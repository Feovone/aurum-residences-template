import { MOTION, gsap, isInViewport, prefersReducedMotion, type RevealOptions } from './motion'
import { revealChars, revealCharsRotate, revealLines, revealLinks, revealRise, revealScale, revealSlide, revealWipe } from './motion-reveal'
import { SPLIT_CLASS, type SplitHost } from './motion-split'

const SHUTTER_IN = 0.5
const SHUTTER_STAGGER = 0.3
const PAGE_LEAVE = SHUTTER_IN + SHUTTER_STAGGER
const SHUTTER_OUT = SHUTTER_IN * 1.5
const REVEAL_DELAY = 0.3
const CLIP_HIDDEN = 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)'
const CLIP_SHOWN = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
const CLIP_GONE = 'polygon(0% 0%, 100% 0%, 100% -2%, 0% -2%)'
const HOVER_CARD_SELECTOR = '[data-hover-card]'

export const PAGE_ROOT_SELECTOR = '.wrap-app > :not(.page-ghost)'
export const SHUTTER_LIFT_DURATION = SHUTTER_OUT + SHUTTER_STAGGER

const shutterParts = (): { panel: HTMLElement | null, shutters: HTMLElement[] } => {
  const panel = document.querySelector<HTMLElement>('[data-transition-panel]')
  const shutters = panel ? [...panel.querySelectorAll<HTMLElement>('[data-transition-shutter]')] : []
  return { panel, shutters }
}

const closeShutter = (): gsap.core.Timeline => {
  const { panel, shutters } = shutterParts()
  const tl = gsap.timeline()
  if (!panel || !shutters.length) return tl
  return tl
    .set(panel, { opacity: 1, pointerEvents: 'none' }, 0)
    .set(shutters, { scaleY: 1.02, yPercent: 50, clipPath: CLIP_HIDDEN }, 0)
    .to(shutters, { duration: SHUTTER_IN, ease: 'power3.in', yPercent: 0, clipPath: CLIP_SHOWN, stagger: { amount: SHUTTER_STAGGER, from: 'end' } }, 0)
}

export const coverWithShutter = (): void => {
  const { panel, shutters } = shutterParts()
  if (!panel || !shutters.length) return
  gsap.set(panel, { opacity: 1, pointerEvents: 'none' })
  gsap.set(shutters, { scaleY: 1.02, yPercent: 0, clipPath: CLIP_SHOWN })
}

export const liftShutter = (): gsap.core.Timeline => {
  const { panel, shutters } = shutterParts()
  const tl = gsap.timeline()
  if (!panel || !shutters.length) return tl
  return tl
    .to(shutters, { duration: SHUTTER_OUT, ease: 'expo.out', clipPath: CLIP_GONE, yPercent: -50, stagger: { amount: SHUTTER_STAGGER, from: 'end' }, overwrite: 'auto' })
    .set(panel, { opacity: 0 })
}

export const slideInPage = (el: Element): gsap.core.Tween =>
  gsap.fromTo(el, { position: 'relative', top: '20vh' }, { top: 0, ease: 'expo.out', duration: PAGE_LEAVE, immediateRender: false, clearProps: 'position,top' })

export const PAGE_TRANSITION = {
  duration: PAGE_LEAVE + SHUTTER_LIFT_DURATION,
  revealAt: PAGE_LEAVE - MOTION.durDelayReveal,
  revealDelay: REVEAL_DELAY,
  leave: (ghost: Element): gsap.core.Timeline => {
    if (prefersReducedMotion()) return gsap.timeline().set(ghost, { autoAlpha: 0 })
    return gsap.timeline()
      .add(closeShutter(), 0)
      .fromTo(ghost, { top: '0vh' }, { top: '-15vh', ease: 'power3.in', duration: SHUTTER_IN * 1.5 }, 0)
      .set(ghost, { autoAlpha: 0 }, PAGE_LEAVE)
  },
  enter: (page: Element): gsap.core.Timeline => {
    if (prefersReducedMotion()) return gsap.timeline()
    return gsap.timeline()
      .set(page, { autoAlpha: 0 }, 0)
      .set(page, { autoAlpha: 1 }, PAGE_LEAVE)
      .add(liftShutter(), PAGE_LEAVE)
      .add(slideInPage(page), PAGE_LEAVE)
      .set(page, { clearProps: 'opacity,visibility' })
  },
} as const

const visibleOutsideCards = (root: ParentNode, selector: string): HTMLElement[] =>
  [...root.querySelectorAll<HTMLElement>(selector)].filter((el) => isInViewport(el) && !el.closest(HOVER_CARD_SELECTOR))

const byType = (type: string): string => `[data-scroll-reveal-type='${type}'], [data-el-type='${type}']`

const LEAVE: RevealOptions = { type: 'leave' }

const hideSlider = (slider: HTMLElement): void => {
  slider.querySelectorAll<HTMLElement>('[data-slide-title-idx]').forEach((el) => revealChars(el, LEAVE))
  slider.querySelectorAll<HTMLElement>('[data-slide-description-idx]').forEach((el) => revealLines(el, LEAVE))
  slider.querySelectorAll<HTMLElement>('[data-ctn-idx]').forEach((el) => revealScale(el, LEAVE))
  slider.querySelectorAll<HTMLElement>('[data-slide-image-wrapper-idx]').forEach((el) => revealSlide(el, LEAVE))
}

export const hideVisibleElements = (root: ParentNode): void => {
  visibleOutsideCards(root, byType('script')).forEach((el) => revealCharsRotate(el, LEAVE))
  visibleOutsideCards(root, byType('h')).forEach((el) => revealChars(el, LEAVE))
  visibleOutsideCards(root, byType('p')).forEach((el) => revealLines(el, LEAVE))
  const rise = [...root.querySelectorAll<HTMLElement>("[data-scroll-reveal-type='rise']")].filter(isInViewport)
  if (rise.length) revealRise(rise, 'hide')
  const links = visibleOutsideCards(root, byType('link'))
  if (links.length) revealLinks(links, 'hide')
  visibleOutsideCards(root, byType('ctn')).forEach((el) => revealScale(el, LEAVE))
  visibleOutsideCards(root, byType('line')).forEach((el) => revealWipe(el, LEAVE))
  visibleOutsideCards(root, '[data-common-slider]').forEach(hideSlider)
}

const freezeMedia = (source: Element, clone: Element): void => {
  const media = source.shadowRoot?.querySelector('video, canvas') ?? source
  const isVideo = media instanceof HTMLVideoElement
  if (!isVideo && !(media instanceof HTMLCanvasElement)) return
  if (isVideo && media.readyState < media.HAVE_CURRENT_DATA) return
  const canvas = document.createElement('canvas')
  for (const { name, value } of clone.attributes) canvas.setAttribute(name, value)
  canvas.width = isVideo ? media.videoWidth : media.width
  canvas.height = isVideo ? media.videoHeight : media.height
  canvas.style.objectFit = getComputedStyle(media).objectFit
  try {
    canvas.getContext('2d')?.drawImage(media, 0, 0)
  } catch {
    return
  }
  clone.replaceWith(canvas)
}

const copySplitState = (source: SplitHost, clone: SplitHost): void => {
  if (!source.motionSplit) return
  const ghostSplit = {
    lines: [...clone.querySelectorAll(`.${SPLIT_CLASS.line}`)],
    words: [...clone.querySelectorAll(`.${SPLIT_CLASS.word}`)],
    chars: [...clone.querySelectorAll(`.${SPLIT_CLASS.char}`)],
    revert: (): void => {},
  }
  clone.motionSplit = ghostSplit as unknown as SplitHost['motionSplit']
}

export const createPageGhost = (page: HTMLElement): HTMLElement => {
  const rect = page.getBoundingClientRect()
  const ghost = document.createElement('div')
  const viewport = document.createElement('div')
  const clone = page.cloneNode(true) as HTMLElement
  const cloned = clone.querySelectorAll<HTMLElement>('*')
  page.querySelectorAll<HTMLElement>('*').forEach((node, index) => {
    const twin = cloned[index]
    if (!twin) return
    copySplitState(node, twin)
    freezeMedia(node, twin)
  })
  ghost.className = 'page-ghost'
  ghost.setAttribute('aria-hidden', 'true')
  ghost.style.setProperty('--scrollbar-width', '0px')
  Object.assign(ghost.style, {
    position: 'fixed', top: '0px', left: `${rect.left}px`, width: `${rect.width}px`, height: `${window.innerHeight}px`,
    zIndex: '1001', overflow: 'hidden', pointerEvents: 'none', backgroundColor: getComputedStyle(document.body).backgroundColor,
  })
  Object.assign(viewport.style, { height: '100%', overflow: 'hidden' })
  viewport.append(clone)
  ghost.append(viewport)
  page.before(ghost)
  viewport.scrollTop = -rect.top
  return ghost
}

