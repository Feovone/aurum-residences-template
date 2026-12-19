import type { Ref } from 'vue'

const ESCAPE_KEY = 'Escape'
const FOOTER_SELECTOR = 'footer'
const FOOTER_ROOT_MARGIN = '0px 0px -50% 0px'
const WIDTH_DURATION_MS = 400
const WIDTH_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

export interface BrowserDockRefs {
  section: Readonly<Ref<HTMLElement | null>>
  locRef: Readonly<Ref<HTMLElement | null>>
  distRef: Readonly<Ref<HTMLElement | null>>
}

const observeVisibility = (section: HTMLElement, shown: Ref<boolean>): IntersectionObserver[] => {
  const state = { inSection: false, atFooter: false }
  const update = (): void => void (shown.value = state.inSection && !state.atFooter)
  const sectionObserver = new IntersectionObserver(([entry]) => {
    state.inSection = !!entry?.isIntersecting
    update()
  })
  sectionObserver.observe(section)
  const footerObserver = new IntersectionObserver(([entry]) => {
    state.atFooter = !!entry?.isIntersecting
    update()
  }, { rootMargin: FOOTER_ROOT_MARGIN })
  const footer = document.querySelector(FOOTER_SELECTOR)
  if (footer) footerObserver.observe(footer)
  return [sectionObserver, footerObserver]
}

const animateWidth = (element: HTMLElement, frames: Keyframe[], done: () => void): void => {
  element.style.overflow = 'hidden'
  element.animate(frames, { duration: prefersReducedMotion() ? 0 : WIDTH_DURATION_MS, easing: WIDTH_EASING }).onfinish = () => {
    element.style.overflow = ''
    done()
  }
}

export const onWidthEnter = (el: Element, done: () => void): void => {
  const element = el as HTMLElement
  animateWidth(element, [{ width: '0px', opacity: 0 }, { width: `${element.offsetWidth}px`, opacity: 1 }], done)
}

export const onWidthLeave = (el: Element, done: () => void): void => {
  const element = el as HTMLElement
  animateWidth(element, [
    { width: `${element.offsetWidth}px`, opacity: 1 },
    { width: '0px', opacity: 0, marginLeft: '0px' },
  ], done)
}

const useExclusiveMenus = (overlayOpen: Ref<boolean>) => {
  const locOpen = ref<boolean>(false)
  const distOpen = ref<boolean>(false)
  watch(overlayOpen, (open) => {
    if (open) locOpen.value = distOpen.value = false
  })
  watch(locOpen, (open) => {
    if (open) distOpen.value = false
  })
  watch(distOpen, (open) => {
    if (open) locOpen.value = false
  })
  return { locOpen, distOpen }
}

export const useBrowserDock = (refs: BrowserDockRefs) => {
  const overlayOpen = ref<boolean>(false)
  const shown = ref<boolean>(false)
  const { locOpen, distOpen } = useExclusiveMenus(overlayOpen)
  const observers = shallowRef<IntersectionObserver[]>([])

  const onPointerDown = (event: PointerEvent): void => {
    const target = event.target as Node
    if (locOpen.value && !refs.locRef.value?.contains(target)) locOpen.value = false
    if (distOpen.value && !refs.distRef.value?.contains(target)) distOpen.value = false
  }
  const onKeydown = (event: KeyboardEvent): void => {
    if (event.key === ESCAPE_KEY) locOpen.value = distOpen.value = false
  }

  onMounted(() => {
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeydown)
    const section = refs.section.value
    if (section && 'IntersectionObserver' in window) observers.value = observeVisibility(section, shown)
  })
  onBeforeUnmount(() => {
    document.removeEventListener('pointerdown', onPointerDown)
    document.removeEventListener('keydown', onKeydown)
    observers.value.forEach((observer) => observer.disconnect())
  })

  return { overlayOpen, shown, locOpen, distOpen }
}

export const useMeasuredWidth = (element: Readonly<Ref<HTMLElement | null>>, source: Readonly<Ref<string>>) => {
  const width = ref<number>(0)
  const measure = (): void => void (width.value = element.value?.offsetWidth ?? 0)
  watch(source, () => nextTick(measure))
  onMounted(measure)
  return width
}
