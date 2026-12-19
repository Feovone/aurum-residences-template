const SCROLL_BASE_DURATION = 1.2
const SCROLL_MAX_DURATION = 2.4
const SCROLL_DISTANCE_FACTOR = 6000

const targetOffset = (target: number | HTMLElement): number => {
  if (typeof target === 'number') return target
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  return target.getBoundingClientRect().top + window.scrollY - margin
}

export const useSmoothScroll = () => {
  const lenis = useLenis()
  const scrollTo = (target: number | HTMLElement): void => {
    const top = Math.max(0, targetOffset(target))
    const reduced = prefersReducedMotion()
    if (!lenis.value || reduced) {
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
      return
    }
    lenis.value.start()
    const distance = Math.abs(top - window.scrollY)
    lenis.value.scrollTo(top, {
      duration: Math.min(SCROLL_MAX_DURATION, SCROLL_BASE_DURATION + distance / SCROLL_DISTANCE_FACTOR),
      easing: easeInOutQuart,
      force: true,
    })
  }
  return {
    scrollTo,
    stop: (): void => lenis.value?.stop(),
    start: (): void => lenis.value?.start(),
  }
}
