import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export { gsap, ScrollTrigger }

export const MOTION = { durS: 0.4, durM: 0.8, durL: 1.2, durDelayReveal: 0.3 } as const
export type MotionDuration = 'durS' | 'durM' | 'durL'

export const STAGGER_STEP = 0.1
export const DESKTOP_MIN_WIDTH = 1024

export const EASE = {
  inOut: 'custom.inOut',
  out: 'custom.out',
  in: 'custom.in',
  ease: 'custom.ease',
} as const

export const CUSTOM_EASES: Record<string, string> = {
  'custom.inOut': '0.65,0,0.35,1',
  'custom.out': '0.33,1,0.68,1',
  'custom.in': '0.32,0,0.67,0',
  'custom.ease': '0.25,0.1,0.25,1',
  'custom.write': '0.333,0,0.667,1',
  'custom.diveIn': '0.6, 0, 0, 1',
  'custom.horScroll': '0.25,0,0.75,1',
  'custom.softOut': '0.33,1,0.68,1',
  'custom.softIn': '0.33,0,0.67,0',
}

export const STATE_KEY = {
  lenis: 'lenis',
  scrollLocked: 'scroll-locked',
  preloader: 'preloader-state',
  preloaderLifting: 'preloader-lifting',
  firstLoad: 'first-load-state',
  navigation: 'navigation-state',
  motionCleanups: 'motion-cleanups',
} as const

export type RevealType = 'enter' | 'leave'

export interface RevealOptions {
  type: RevealType
  duration?: MotionDuration
  ease?: string
  delay?: number
}

export type MotionAnimation = gsap.core.Timeline | gsap.core.Tween

export const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isDesktop = (): boolean => window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`).matches

export const easeInOutQuart = (t: number): number => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2)

export const resolveDuration = (duration: MotionDuration | undefined, fallback: MotionDuration): number =>
  MOTION[duration ?? fallback]

export const resolveEnterDelay = (delay: number | undefined): number => delay ?? MOTION.durDelayReveal

export const setInstantVisibility = (target: gsap.TweenTarget, type: RevealType): gsap.core.Timeline => {
  gsap.set(target, { autoAlpha: type === 'enter' ? 1 : 0 })
  return gsap.timeline()
}

export const isInViewport = (el: Element): boolean => {
  const { top, bottom } = el.getBoundingClientRect()
  return bottom > 0 && top < (window.innerHeight || document.documentElement.clientHeight)
}

