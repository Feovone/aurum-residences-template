import type Lenis from 'lenis'
import { DESKTOP_MIN_WIDTH, EASE, MOTION, gsap, prefersReducedMotion } from './motion'

const SNAP_IDLE_MS = 200
const SNAP_RECENT_MS = SNAP_IDLE_MS + 50
const SNAP_TOLERANCE = 1
const SNAP_MAX_HEIGHT_RATIO = 1.1
const SNAP_AGGRESSIVE = 'aggressive'

interface SnapState {
  ratios: Map<HTMLElement, number>
  timer: ReturnType<typeof setTimeout> | null
  last: HTMLElement | null
  lastScroll: number | null
  lastUserScroll: number | null
}

const snapCandidates = (): HTMLElement[] =>
  gsap.utils.toArray<HTMLElement>('[data-snap-section]').filter(
    (el) => el.offsetHeight <= window.innerHeight * SNAP_MAX_HEIGHT_RATIO && getComputedStyle(el).position !== 'sticky',
  )

const mostVisible = (ratios: Map<HTMLElement, number>): HTMLElement | null => {
  let best: HTMLElement | null = null
  let bestRatio = 0
  ratios.forEach((ratio, el) => {
    if (ratio > bestRatio) {
      bestRatio = ratio
      best = el
    }
  })
  return best
}

const shouldSkip = (state: SnapState, lenis: Lenis, target: HTMLElement): boolean => {
  if (target !== state.last) return false
  const aggressive = target.dataset.snapSection === SNAP_AGGRESSIVE
  return !aggressive || (state.lastScroll !== null && Math.abs(lenis.scroll - state.lastScroll) < SNAP_TOLERANCE)
}

const trySnap = (state: SnapState, lenis: Lenis): void => {
  state.timer = null
  const recent = state.lastUserScroll !== null && performance.now() - state.lastUserScroll <= SNAP_RECENT_MS
  if (lenis.isStopped || !recent) return
  const target = mostVisible(state.ratios)
  if (!target || Math.abs(target.getBoundingClientRect().top) < SNAP_TOLERANCE * 2) return
  if (shouldSkip(state, lenis, target)) return
  state.last = target
  lenis.scrollTo(target, {
    duration: MOTION.durL,
    easing: gsap.parseEase(EASE.ease),
    onComplete: () => { state.lastScroll = lenis.scroll },
  })
}

const createObserver = (state: SnapState): IntersectionObserver =>
  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target as HTMLElement
        if (entry.isIntersecting) {
          state.ratios.set(el, entry.intersectionRatio)
          return
        }
        state.ratios.delete(el)
        if (state.last === el) {
          state.last = null
          state.lastScroll = null
        }
      })
    },
    { threshold: 0.5 },
  )

export const initSnap = (lenis: Lenis | null): (() => void) | null => {
  if (window.innerWidth < DESKTOP_MIN_WIDTH || prefersReducedMotion()) return null
  const sections = snapCandidates()
  if (!sections.length || !lenis) return null
  const state: SnapState = { ratios: new Map(), timer: null, last: null, lastScroll: null, lastUserScroll: null }
  const observer = createObserver(state)
  const onScroll = (): void => {
    if (lenis.isScrolling) state.lastUserScroll = performance.now()
    if (state.timer) clearTimeout(state.timer)
    state.timer = setTimeout(() => trySnap(state, lenis), SNAP_IDLE_MS)
  }
  sections.forEach((el) => observer.observe(el))
  lenis.on('scroll', onScroll)
  return () => {
    if (state.timer) clearTimeout(state.timer)
    lenis.off('scroll', onScroll)
    observer.disconnect()
  }
}
