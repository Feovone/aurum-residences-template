interface MotionCleanups {
  snap?: () => void
  lightbox?: () => void
  resizeObserver?: ResizeObserver
}

const COMMON_INIT_DELAY_MS = 350
const REFRESH_DEBOUNCE_MS = 100
const MASTER_PRELOADER_SELECTOR = '#master-preloader'

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

const observeLayoutChanges = (cleanups: MotionCleanups): void => {
  if (cleanups.resizeObserver) return
  const timer = ref<ReturnType<typeof setTimeout> | null>(null)
  cleanups.resizeObserver = markRaw(new ResizeObserver(() => {
    if (timer.value) clearTimeout(timer.value)
    timer.value = setTimeout(() => ScrollTrigger.refresh(), REFRESH_DEBOUNCE_MS)
  }))
  cleanups.resizeObserver.observe(document.documentElement)
}

export const useAnimations = () => {
  const cleanups = useState<MotionCleanups>(STATE_KEY.motionCleanups, () => ({}))
  const lenis = useLenis()
  const { lockScroll } = useScrollLock()

  const initReveals = (root: ParentNode, delay = 0): void => {
    initScrollReveals(root, delay)
    initParallax(root)
  }

  const initSnapSections = (): void => {
    cleanups.value.snap?.()
    cleanups.value.snap = initSnap(lenis.value) ?? undefined
  }

  const initLightboxes = (): void => {
    cleanups.value.lightbox?.()
    cleanups.value.lightbox = initLightbox(lockScroll)
  }

  const initCommonAnimations = async (root: ParentNode = document, delayMs = COMMON_INIT_DELAY_MS, revealDelay = 0): Promise<void> => {
    if (delayMs > 0) await wait(delayMs)
    initLightboxes()
    initReveals(root, revealDelay)
    initSnapSections()
    observeLayoutChanges(cleanups.value)
  }

  const removeMasterPreloader = (): void => {
    document.querySelector(MASTER_PRELOADER_SELECTOR)?.remove()
  }

  return {
    initCommonAnimations,
    removeMasterPreloader,
    animateHideVisibleElems: hideVisibleElements,
    initReveals,
    initSnapSections,
  }
}
