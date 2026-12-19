import Lenis from 'lenis'

const LENIS_DURATION = 1.2
const LENIS_TOUCH_MULTIPLIER = 2
const SCROLL_RESTORATION = 'manual'

const lenisEasing = (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t))

export default defineNuxtPlugin(() => {
  const lenis = useLenis()
  const instance = markRaw(new Lenis({
    wrapper: window,
    duration: LENIS_DURATION,
    smoothWheel: true,
    touchMultiplier: LENIS_TOUCH_MULTIPLIER,
    easing: lenisEasing,
    infinite: false,
  }))
  lenis.value = instance
  instance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => instance.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  if ('scrollRestoration' in window.history) {
    ScrollTrigger.clearScrollMemory(SCROLL_RESTORATION)
    useRouter().afterEach(() => {
      window.history.scrollRestoration = SCROLL_RESTORATION
    })
  }
})
