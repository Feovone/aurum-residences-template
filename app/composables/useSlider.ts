import type { Ref, ShallowRef } from 'vue'
import type { RevealType } from '~/utils/motion'

interface SlideParts {
  id: number
  roots: HTMLElement[]
  imageWrappers: HTMLElement[]
  title: HTMLElement[]
  description: HTMLElement[]
  cta: HTMLElement | null
}

export interface SliderAutoplay {
  enabled: boolean
  interval: number
}

export interface SliderTrigger {
  trigger: string | Element
  start: string
}

export interface SliderOptions {
  wrapper: string
  loop?: boolean
  showByTrigger?: SliderTrigger
  autoplay?: SliderAutoplay | false
  revealFirstImage?: boolean
}

interface SwipeState {
  active: boolean
  startX: number
  startY: number
  direction: 'horizontal' | 'vertical' | null
}

const ITEM_STAGGER = 0.1
const AUTOPLAY_MIN_MS = 3000
const SWIPE_MIN_PX = 50
const SWIPE_LOCK_PX = 10
const SLIDE_DURATION = MOTION.durDelayReveal + MOTION.durL

const collectSlides = (root: HTMLElement): Map<number, SlideParts> => {
  const slides = new Map<number, SlideParts>()
  root.querySelectorAll<HTMLElement>('[data-slide-wrapper-idx]').forEach((wrapper) => {
    const id = Number(wrapper.getAttribute('data-slide-wrapper-idx'))
    const known = slides.get(id)
    if (known) {
      known.roots.push(wrapper)
      return
    }
    slides.set(id, {
      id,
      roots: [wrapper],
      imageWrappers: [...root.querySelectorAll<HTMLElement>(`[data-slide-image-wrapper-idx="${id}"]`)],
      title: [...root.querySelectorAll<HTMLElement>(`[data-slide-title-idx="${id}"]`)],
      description: [...root.querySelectorAll<HTMLElement>(`[data-slide-description-idx="${id}"]`)],
      cta: root.querySelector<HTMLElement>(`[data-ctn-idx="${id}"]`),
    })
  })
  return slides
}

const addTextReveals = (tl: gsap.core.Timeline, slide: SlideParts, type: RevealType, offset: number): void => {
  tl.add(() => slide.title.forEach((el, i) => revealChars(el, { type, delay: i * ITEM_STAGGER + offset })), type === 'enter' ? '<' : 'start')
  if (slide.description.length) {
    tl.add(() => slide.description.forEach((el, i) => revealLines(el, { type, delay: i * ITEM_STAGGER + offset })), 'start')
  }
  if (slide.cta) tl.add(revealScale(slide.cta, { type, delay: type === 'enter' && offset > 0 ? offset : undefined }), 'start')
}

const animateSwap = (from: SlideParts, to: SlideParts, hooks: { onStart: () => void, onComplete: () => void }): void => {
  gsap.killTweensOf([from.title, to.title, from.description, to.description, from.cta, to.cta].flat().filter(Boolean))
  const tl = gsap.timeline()
    .to({}, {
      duration: SLIDE_DURATION,
      onStart: () => {
        hooks.onStart()
        gsap.set(to.roots, { autoAlpha: 1 })
      },
      onComplete: () => {
        hooks.onComplete()
        gsap.set(from.roots, { autoAlpha: 0 })
      },
    })
    .addLabel('start', 0)
    .add(() => from.imageWrappers.forEach((el) => revealSlide(el, { type: 'leave', delay: MOTION.durDelayReveal })), 'start')
    .add(() => to.imageWrappers.forEach((el) => revealSlide(el, { type: 'enter' })), 'start')
  addTextReveals(tl, from, 'leave', 0)
  addTextReveals(tl, to, 'enter', MOTION.durM)
}

const markGaps = (slides: Map<number, SlideParts>): void => {
  slides.forEach((slide) => {
    slide.title.forEach((el) => el.classList.add('split-line-mask__title-gap'))
    slide.description.forEach((el) => el.classList.add('split-line-mask__description-gap'))
  })
}

const useSwipe = (onNext: () => void, onPrev: () => void, isBusy: () => boolean) => {
  const swipe: SwipeState = { active: false, startX: 0, startY: 0, direction: null }
  const start = (event: TouchEvent): void => {
    const touch = event.touches[0]
    if (isBusy() || !touch) return
    Object.assign(swipe, { active: true, startX: touch.clientX, startY: touch.clientY, direction: null })
  }
  const move = (event: TouchEvent): void => {
    const touch = event.touches[0]
    if (!swipe.active || !touch) return
    const dx = touch.clientX - swipe.startX
    const dy = touch.clientY - swipe.startY
    if (!swipe.direction) {
      if (Math.abs(dx) < SWIPE_LOCK_PX && Math.abs(dy) < SWIPE_LOCK_PX) return
      swipe.direction = Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical'
    }
    if (swipe.direction === 'horizontal' && event.cancelable) event.preventDefault()
  }
  const end = (event: TouchEvent): void => {
    const touch = event.changedTouches[0]
    const direction = swipe.direction
    Object.assign(swipe, { active: false, direction: null })
    if (direction !== 'horizontal' || !touch || isBusy()) return
    const dx = touch.clientX - swipe.startX
    if (Math.abs(dx) >= SWIPE_MIN_PX) (dx < 0 ? onNext : onPrev)()
  }
  const cancel = (): void => { Object.assign(swipe, { active: false, direction: null }) }
  const bind = (el: HTMLElement): void => {
    el.style.touchAction = 'pan-y'
    el.addEventListener('touchstart', start, { passive: true })
    el.addEventListener('touchmove', move, { passive: false })
    el.addEventListener('touchend', end)
    el.addEventListener('touchcancel', cancel)
  }
  const unbind = (el: HTMLElement): void => {
    el.removeEventListener('touchstart', start)
    el.removeEventListener('touchmove', move)
    el.removeEventListener('touchend', end)
    el.removeEventListener('touchcancel', cancel)
  }
  return { bind, unbind }
}

const useAutoplay = (autoplay: SliderAutoplay | false, isAnimating: Ref<boolean>, onTick: () => void) => {
  const progress = ref(0)
  const frame = ref<number | null>(null)
  const startedAt = ref<number | null>(null)
  const tick = (now: number): void => {
    if (!frame.value || !autoplay || !autoplay.enabled) return
    const interval = Math.max(AUTOPLAY_MIN_MS, autoplay.interval)
    if (isAnimating.value) {
      startedAt.value = null
      progress.value = 0
    } else {
      startedAt.value ??= now
      progress.value = Math.min((now - startedAt.value) / interval, 1)
      if (progress.value >= 1) {
        startedAt.value = null
        onTick()
      }
    }
    frame.value = requestAnimationFrame(tick)
  }
  const stop = (): void => {
    if (frame.value) cancelAnimationFrame(frame.value)
    frame.value = null
    startedAt.value = null
    progress.value = 0
  }
  const start = (): void => {
    if (!autoplay || !autoplay.enabled) return
    stop()
    frame.value = requestAnimationFrame(tick)
  }
  return { progress, start, stop }
}

const revealFirst = (options: SliderOptions, first: SlideParts, root: HTMLElement, state: { isAnimating: Ref<boolean>, isSliderVisible: Ref<boolean>, isAnimationShowSlider: Ref<boolean> }): gsap.core.Timeline => {
  const tl = gsap.timeline({ paused: !!options.showByTrigger })
    .to({}, {
      duration: SLIDE_DURATION,
      onStart: () => {
        state.isAnimating.value = true
        gsap.set(first.roots, { autoAlpha: 1 })
      },
      onComplete: () => {
        state.isAnimating.value = false
        state.isSliderVisible.value = true
        state.isAnimationShowSlider.value = false
        if (!options.revealFirstImage) gsap.set(first.imageWrappers, { visibility: 'inherit' })
      },
    })
    .addLabel('start', 0)
    .add(() => first.imageWrappers.forEach((el) => options.revealFirstImage && revealSlide(el, { type: 'enter' })), 'start')
  addTextReveals(tl, first, 'enter', 0)
  const controls = root.querySelector<HTMLElement>('[data-controls]')
  if (controls) {
    const items = controls.querySelectorAll('[data-el-type]')
    if (items.length) gsap.set(items, { opacity: 1 })
    tl.add(revealScale(controls, { type: 'enter' }), 'start')
  }
  return tl
}

interface NavigationState {
  currentIndex: Ref<number>
  targetIndex: Ref<number>
  switchedToIndex: Ref<number | null>
  isAnimating: Ref<boolean>
}

const createNavigation = (state: NavigationState, slides: ShallowRef<Map<number, SlideParts>>, loop: boolean) => {
  const { currentIndex, targetIndex, switchedToIndex, isAnimating } = state
  const swap = (to: number, track = false): void => {
    const from = slides.value.get(currentIndex.value)
    const next = slides.value.get(to)
    if (!from || !next) return
    targetIndex.value = to
    if (track) switchedToIndex.value = to
    animateSwap(from, next, {
      onStart: () => { isAnimating.value = true },
      onComplete: () => {
        currentIndex.value = to
        isAnimating.value = false
        if (track) switchedToIndex.value = null
      },
    })
  }

  const next = (): void => {
    if (isAnimating.value) return
    swap(loop ? (currentIndex.value + 1) % slides.value.size : currentIndex.value + 1)
  }
  const prev = (): void => {
    if (isAnimating.value) return
    swap(loop ? (currentIndex.value - 1 + slides.value.size) % slides.value.size : currentIndex.value - 1)
  }
  const goTo = (index: number): void => {
    if (isAnimating.value || index < 0 || index >= slides.value.size || index === currentIndex.value) return
    swap(index, true)
  }

  return { next, prev, goTo }
}

export const useSlider = (options: SliderOptions) => {
  const rootEl = ref<HTMLElement | null>(null)
  const initialized = ref(false)
  const currentIndex = ref(0)
  const switchedToIndex = ref<number | null>(null)
  const targetIndex = ref(0)
  const isAnimating = ref(false)
  const isAnimationShowSlider = ref(true)
  const isSliderVisible = ref(false)
  const slides = shallowRef(new Map<number, SlideParts>())

  const { next, prev, goTo } = createNavigation({ currentIndex, targetIndex, switchedToIndex, isAnimating }, slides, options.loop ?? false)

  const autoplay = useAutoplay(options.autoplay ?? false, isAnimating, () => goTo((currentIndex.value + 1) % slides.value.size))
  const swipe = useSwipe(next, prev, () => isAnimating.value)

  const bindAutoplay = (tl: gsap.core.Timeline): void => {
    if (!options.autoplay) return
    tl.then(() => {
      ScrollTrigger.create({
        trigger: options.wrapper,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: autoplay.start,
        onLeave: autoplay.stop,
        onEnterBack: autoplay.start,
        onLeaveBack: autoplay.stop,
      })
    })
  }

  const showSlider = (root: HTMLElement): void => {
    const first = slides.value.get(currentIndex.value)
    if (isSliderVisible.value || isAnimating.value || !first) return
    markGaps(slides.value)
    if (!options.revealFirstImage) {
      gsap.set(first.imageWrappers, { opacity: 1, visibility: 'visible', zIndex: 3, clipPath: 'none' })
    }
    const tl = revealFirst(options, first, root, { isAnimating, isSliderVisible, isAnimationShowSlider })
    if (options.showByTrigger) {
      ScrollTrigger.create({ trigger: options.showByTrigger.trigger, start: options.showByTrigger.start, animation: tl, once: true })
    }
    bindAutoplay(tl)
  }

  const init = (): void => {
    if (initialized.value) return
    const root = document.querySelector<HTMLElement>(options.wrapper)
    if (!root) return
    rootEl.value = root
    slides.value = collectSlides(root)
    initialized.value = true
    swipe.bind(root)
    showSlider(root)
  }

  const destroy = (): void => {
    if (!initialized.value) return
    autoplay.stop()
    if (rootEl.value) swipe.unbind(rootEl.value)
    initialized.value = false
    rootEl.value = null
    slides.value = new Map()
    currentIndex.value = 0
    targetIndex.value = 0
    isAnimating.value = false
    isSliderVisible.value = false
  }

  onBeforeUnmount(destroy)

  return {
    init,
    goTo,
    next,
    prev,
    destroy,
    progress: autoplay.progress,
    initialized,
    isAnimating,
    currentIndex,
    targetIndex,
    switchedToIndex,
    isSliderVisible,
    isAnimationShowSlider,
  }
}
