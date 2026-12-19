import { EASE, MOTION, gsap } from './motion'
import { padTwo } from './format'

interface LightboxParts {
  modal: HTMLElement
  image: HTMLImageElement
  current: HTMLElement | null
  total: HTMLElement | null
  progress: HTMLElement | null
  close: HTMLElement | null
  prev: HTMLElement | null
  next: HTMLElement | null
}

interface LightboxState {
  index: number
  open: boolean
  sliding: boolean
}

type Listener = [EventTarget, string, EventListener]

const SLIDE_SHIFT = 125
const control = (modal: HTMLElement, name: string): HTMLElement | null =>
  modal.querySelector<HTMLElement>(`[data-lightbox-control="${name}"]`)

const findParts = (): LightboxParts | null => {
  const modal = document.querySelector<HTMLElement>('[data-lightbox-modal]')
  const image = modal?.querySelector<HTMLImageElement>('[data-lightbox-img]')
  if (!modal || !image) return null
  return {
    modal,
    image,
    current: control(modal, 'current'),
    total: control(modal, 'total'),
    progress: control(modal, 'progress')?.parentElement ?? null,
    close: control(modal, 'close'),
    prev: control(modal, 'prev'),
    next: control(modal, 'next'),
  }
}

const imageSource = (img: HTMLImageElement): string => img.currentSrc || img.src || img.dataset.src || ''

const updateCounter = (parts: LightboxParts, index: number, count: number): void => {
  if (parts.current) parts.current.textContent = padTwo(index + 1)
  if (parts.total) parts.total.textContent = padTwo(count)
  if (parts.progress) {
    gsap.to(parts.progress, { '--progress': ((index + 1) / count) * 100, duration: MOTION.durS, ease: EASE.out, overwrite: true })
  }
}

const createController = (parts: LightboxParts, sources: string[], lockScroll: (locked: boolean) => void) => {
  const state: LightboxState = { index: 0, open: false, sliding: false }
  const show = (index: number): void => {
    state.index = index
    parts.image.src = sources[index] ?? ''
    updateCounter(parts, index, sources.length)
  }
  const open = (index: number): void => {
    show(index)
    state.open = true
    gsap.set(parts.modal, { display: 'block' })
    gsap.fromTo(parts.modal, { opacity: 0 }, { opacity: 1, duration: MOTION.durM, ease: EASE.out, overwrite: true })
    gsap.fromTo(parts.image, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: MOTION.durM, ease: EASE.out, overwrite: true })
    lockScroll(true)
  }
  const close = (): void => {
    if (!state.open) return
    state.open = false
    gsap.to(parts.modal, {
      opacity: 0, duration: MOTION.durS, ease: EASE.in, overwrite: true,
      onComplete: () => { gsap.set(parts.modal, { display: 'none' }) },
    })
    lockScroll(false)
  }
  const step = (direction: 1 | -1): void => {
    if (!state.open || state.sliding || sources.length < 2) return
    state.sliding = true
    gsap.to(parts.image, {
      xPercent: -direction * SLIDE_SHIFT, duration: MOTION.durS, ease: EASE.in, overwrite: true,
      onComplete: () => {
        show((state.index + direction + sources.length) % sources.length)
        gsap.fromTo(parts.image, { xPercent: direction * SLIDE_SHIFT }, {
          xPercent: 0, duration: MOTION.durM, ease: EASE.out, overwrite: true,
          onComplete: () => { state.sliding = false },
        })
      },
    })
  }
  return { state, open, close, step }
}

type LightboxController = ReturnType<typeof createController>

const KEY_ACTIONS: Record<string, (controller: LightboxController) => void> = {
  Escape: (c) => c.close(),
  ArrowLeft: (c) => c.step(-1),
  ArrowRight: (c) => c.step(1),
}

const collectListeners = (parts: LightboxParts, images: HTMLImageElement[], controller: LightboxController): Listener[] => {
  const listeners: Listener[] = images.map((img, index) => [img, 'click', () => controller.open(index)])
  document.querySelectorAll<HTMLElement>('[data-lightbox-btn]').forEach((btn) => {
    listeners.push([btn, 'click', () => controller.open(Number(btn.dataset.lightboxBtn) || 0)])
  })
  if (parts.close) listeners.push([parts.close, 'click', () => controller.close()])
  if (parts.prev) listeners.push([parts.prev, 'click', () => controller.step(-1)])
  if (parts.next) listeners.push([parts.next, 'click', () => controller.step(1)])
  listeners.push([document, 'keydown', (event) => {
    const action = controller.state.open ? KEY_ACTIONS[(event as KeyboardEvent).key] : undefined
    action?.(controller)
  }])
  return listeners
}

export const initLightbox = (lockScroll: (locked: boolean) => void): (() => void) => {
  const parts = findParts()
  const images = [...document.querySelectorAll<HTMLImageElement>('img[data-lightbox]')].filter((img) => img.offsetParent !== null)
  if (!parts || !images.length) return () => {}
  gsap.set(parts.modal, { display: 'none', opacity: 0 })
  const controller = createController(parts, images.map(imageSource), lockScroll)
  const listeners = collectListeners(parts, images, controller)
  listeners.forEach(([target, type, handler]) => target.addEventListener(type, handler))
  return () => {
    if (controller.state.open) lockScroll(false)
    listeners.forEach(([target, type, handler]) => target.removeEventListener(type, handler))
    gsap.killTweensOf([parts.modal, parts.image])
    gsap.set(parts.modal, { display: 'none', opacity: 0 })
  }
}
