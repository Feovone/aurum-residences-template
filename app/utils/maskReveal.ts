export type MaskRevealMode = 'reveal' | 'hide' | 'initial'

export interface MaskRevealOptions {
  duration?: number
  stagger?: number
}

const MASK_CLASS = 'link-mask'
const INLINE_PREFIX = 'inline'
const REVEAL_OFFSET = 125
const MASK_FLAG = 'masked'

const ensureMask = (element: HTMLElement): void => {
  if (element.dataset[MASK_FLAG]) return
  const mask = document.createElement('div')
  mask.className = MASK_CLASS
  mask.style.display = getComputedStyle(element).display.startsWith(INLINE_PREFIX) ? 'inline-block' : 'block'
  mask.style.overflow = 'visible clip'
  mask.style.verticalAlign = 'top'
  element.before(mask)
  mask.appendChild(element)
  element.dataset[MASK_FLAG] = '1'
  if (getComputedStyle(element).display === INLINE_PREFIX) {
    element.style.display = 'inline-block'
    element.style.verticalAlign = 'top'
  }
}

const addStep = (
  timeline: gsap.core.Timeline,
  element: HTMLElement,
  mode: MaskRevealMode,
  delay: number,
  options: MaskRevealOptions,
): void => {
  if (mode === 'initial') {
    gsap.set(element, { yPercent: REVEAL_OFFSET })
    return
  }
  if (mode === 'reveal') {
    gsap.set(element, { autoAlpha: 1 })
    timeline.fromTo(element, { yPercent: REVEAL_OFFSET }, {
      yPercent: 0, duration: options.duration ?? MOTION.durL, delay, ease: 'custom.out', overwrite: true,
    }, 0)
    return
  }
  timeline.to(element, {
    yPercent: -REVEAL_OFFSET, duration: options.duration ?? MOTION.durS, delay, ease: 'custom.in', overwrite: true,
  }, 0)
}

export const maskReveal = (
  targets: HTMLElement[],
  mode: MaskRevealMode,
  delay?: number,
  options: MaskRevealOptions = {},
): gsap.core.Timeline => {
  const timeline = gsap.timeline()
  if (!targets.length) return timeline
  if (prefersReducedMotion()) {
    gsap.set(targets, { autoAlpha: mode === 'hide' ? 0 : 1, yPercent: 0 })
    return timeline
  }
  targets.forEach((element, index) => {
    ensureMask(element)
    const offset = index * (options.stagger ?? STAGGER_STEP)
    const base = mode === 'reveal' ? (delay ?? MOTION.durDelayReveal) : (delay ?? 0)
    const extra = mode === 'reveal' || options.stagger ? offset : 0
    addStep(timeline, element, mode, base + extra, options)
  })
  return timeline
}
