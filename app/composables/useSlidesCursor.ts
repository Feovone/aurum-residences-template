import type { Ref } from 'vue'

const FINE_POINTER_QUERY = '(min-width: 1024px) and (hover: hover) and (pointer: fine)'
const MOUSE_POINTER = 'mouse'
const FOLLOW_DURATION = 0.45
const FOLLOW_EASE = 'power3'
const PLATE_HIDDEN = { rotate: -90, scale: 0 }
const MS_PER_SECOND = 1000

interface SlidesCursorRefs {
  list: Ref<HTMLElement | null>
  cursor: Ref<HTMLElement | null>
  plate: Ref<HTMLElement | null>
  label: Ref<HTMLElement | null>
}

type QuickTo = (value: number, start?: number) => void

const showPlate = (plate: HTMLElement, label: HTMLElement): void => {
  const hidden = Number(gsap.getProperty(plate, 'opacity')) === 0
  if (hidden) gsap.set(plate, PLATE_HIDDEN)
  gsap.to(plate, { rotate: 0, scale: 1, autoAlpha: 1, duration: MOTION.durM, ease: 'custom.out', overwrite: true })
  revealLines(label, { type: 'enter', delay: hidden ? STAGGER_STEP : 0 })
}

const hidePlate = (plate: HTMLElement, label: HTMLElement): void => {
  gsap.to(plate, { rotate: 90, scale: 0, autoAlpha: 0, duration: MOTION.durS, ease: 'custom.out', overwrite: true })
  revealLines(label, { type: 'leave', duration: 'durS', ease: 'custom.out' })
}

export const useSlidesCursor = (refs: SlidesCursorRefs) => {
  const hovering = ref(false)
  const pointer = { x: 0, y: 0, tracked: false }
  const movers = shallowRef<{ x: QuickTo, y: QuickTo } | null>(null)
  const finePointer = shallowRef<MediaQueryList | null>(null)
  const leftAt = ref(-MOTION.durS * MS_PER_SECOND)

  const snapToPointer = (): void => {
    if (hovering.value || performance.now() - leftAt.value < MOTION.durS * MS_PER_SECOND) return
    movers.value?.x(pointer.x, pointer.x)
    movers.value?.y(pointer.y, pointer.y)
  }

  const follow = (): void => {
    movers.value?.x(pointer.x)
    movers.value?.y(pointer.y)
  }

  const track = (x: number, y: number): void => {
    pointer.x = x
    pointer.y = y
    pointer.tracked = true
    snapToPointer()
    follow()
  }

  const isInside = (): boolean => {
    const list = refs.list.value
    const hit = list ? document.elementFromPoint(pointer.x, pointer.y) : null
    return !!hit && !!list?.contains(hit)
  }

  const isFineMouse = (event: PointerEvent): boolean =>
    event.pointerType === MOUSE_POINTER && !!finePointer.value?.matches

  const onPointerMove = (event: PointerEvent): void => {
    if (!isFineMouse(event)) return
    track(event.clientX, event.clientY)
    if (!hovering.value) hovering.value = isInside()
  }

  const onPointerLeave = (event: PointerEvent): void => {
    if (isFineMouse(event)) track(event.clientX, event.clientY)
    hovering.value = false
  }

  const onWindowMove = (event: PointerEvent): void => {
    if (!isFineMouse(event)) return
    pointer.x = event.clientX
    pointer.y = event.clientY
    pointer.tracked = true
  }

  useScrollFrame(() => {
    if (!finePointer.value?.matches || !pointer.tracked) return
    const inside = isInside()
    if (inside) {
      snapToPointer()
      follow()
    }
    if (hovering.value !== inside) hovering.value = inside
  })

  watch(hovering, (active) => {
    const plate = refs.plate.value
    const label = refs.label.value
    if (!active) leftAt.value = performance.now()
    if (!plate || !label) return
    if (active) showPlate(plate, label)
    else hidePlate(plate, label)
  })

  const setup = (): void => {
    finePointer.value = window.matchMedia(FINE_POINTER_QUERY)
    window.addEventListener('pointermove', onWindowMove, { passive: true })
    const cursor = refs.cursor.value
    if (!cursor) return
    if (refs.plate.value) gsap.set(refs.plate.value, { ...PLATE_HIDDEN, autoAlpha: 0 })
    const duration = prefersReducedMotion() ? 0 : FOLLOW_DURATION
    movers.value = {
      x: gsap.quickTo(cursor, 'x', { duration, ease: FOLLOW_EASE }),
      y: gsap.quickTo(cursor, 'y', { duration, ease: FOLLOW_EASE }),
    }
  }

  const teardown = (): void => {
    window.removeEventListener('pointermove', onWindowMove)
    if (refs.cursor.value) gsap.killTweensOf(refs.cursor.value)
    if (refs.plate.value) gsap.killTweensOf(refs.plate.value)
  }

  onMounted(setup)
  onBeforeUnmount(teardown)

  return { onPointerMove, onPointerLeave }
}
