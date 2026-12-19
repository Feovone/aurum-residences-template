const BASE_DURATION = 1.2
const MAX_DURATION = 2.4
const DISTANCE_PER_SECOND = 6000
const HALF = 0.5

const easeInOutQuart = (t: number): number => (t < HALF ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2)

const targetTop = (element: HTMLElement): number => {
  const margin = Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0
  return element.getBoundingClientRect().top + window.scrollY - margin
}

export const useScrollToSection = () => {
  const lenis = useLenis()
  return (element: HTMLElement): void => {
    const top = Math.max(0, targetTop(element))
    const reduced = prefersReducedMotion()
    if (!lenis.value || reduced) {
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
      return
    }
    lenis.value.start()
    const distance = Math.abs(top - window.scrollY)
    lenis.value.scrollTo(top, {
      duration: Math.min(MAX_DURATION, BASE_DURATION + distance / DISTANCE_PER_SECOND),
      easing: easeInOutQuart,
      force: true,
    })
  }
}
