import type { Ref } from 'vue'

const CYCLE_INTERVAL_MS = 900
const SHOT_IMAGE_SELECTOR = '.shot img'
const TOUCHED_TILE_STATE = 'gallery-touched-tile'
const MOUSE_POINTER = 'mouse'

export interface ShotCycleOptions {
  key: string
  count: number
  start: number
  root: Readonly<Ref<HTMLElement | null>>
}

const nextLoaded = (opts: ShotCycleOptions, current: number, loaded: Set<number>): number | null => {
  const images = opts.root.value?.querySelectorAll<HTMLImageElement>(SHOT_IMAGE_SELECTOR)
  for (let step = 1; step < opts.count; step++) {
    const index = (current + step) % opts.count
    const image = images?.[index]
    if (image?.complete && image.naturalWidth > 0) loaded.add(index)
    if (loaded.has(index)) return index
  }
  return null
}

const watchVisibility = (opts: ShotCycleOptions, touched: Ref<string | null>): IntersectionObserver | null => {
  const element = opts.root.value
  if (!element) return null
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting && touched.value === opts.key) touched.value = null
  })
  observer.observe(element)
  return observer
}

export const useShotCycle = (opts: ShotCycleOptions) => {
  const current = ref<number>(opts.start)
  const hovered = ref<boolean>(false)
  const loaded = new Set<number>([opts.start])
  const touched = useState<string | null>(TOUCHED_TILE_STATE, () => null)
  const timer = ref<number>()
  const observer = shallowRef<IntersectionObserver | null>(null)
  const active = computed<boolean>(() => hovered.value || touched.value === opts.key)

  const advance = (): void => {
    const index = nextLoaded(opts, current.value, loaded)
    if (index !== null) current.value = index
  }

  watch(active, (isActive) => {
    window.clearInterval(timer.value)
    if (opts.count < 2 || prefersReducedMotion() || !isActive) return
    advance()
    timer.value = window.setInterval(advance, CYCLE_INTERVAL_MS)
  })

  onMounted(() => (observer.value = watchVisibility(opts, touched)))
  onBeforeUnmount(() => {
    window.clearInterval(timer.value)
    observer.value?.disconnect()
    if (touched.value === opts.key) touched.value = null
  })

  return {
    current,
    markLoaded: (index: number): void => void loaded.add(index),
    onPointerEnter: (event: PointerEvent): void => {
      if (event.pointerType === MOUSE_POINTER) hovered.value = true
    },
    onPointerLeave: (): void => void (hovered.value = false),
    onTouchStart: (): void => void (touched.value = opts.key),
  }
}
