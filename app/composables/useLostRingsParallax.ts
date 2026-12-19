import type { Ref } from 'vue'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
const DEPTH_SCALE = 4
const EASING = 0.08

interface Point {
  x: number
  y: number
}

export const useLostRingsParallax = (rootRef: Ref<HTMLElement | null>, depths: readonly number[]): void => {
  const pointer: Point = { x: 0, y: 0 }
  let frame = 0
  const onMove = (event: PointerEvent): void => {
    pointer.x = event.clientX - innerWidth / 2
    pointer.y = event.clientY - innerHeight / 2
  }
  onMounted(() => {
    const root = rootRef.value
    if (!root || prefersReducedMotion() || !matchMedia(FINE_POINTER_QUERY).matches) return
    const rings = Array.from(root.children) as HTMLElement[]
    const offsets: Point[] = rings.map(() => ({ x: 0, y: 0 }))
    const tick = (): void => {
      rings.forEach((ring, index) => {
        const offset = offsets[index]
        const depth = depths[index] ?? 0
        if (!offset) return
        offset.x += (pointer.x * depth * DEPTH_SCALE - offset.x) * EASING
        offset.y += (pointer.y * depth * DEPTH_SCALE - offset.y) * EASING
        ring.style.transform = `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`
      })
      frame = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', onMove)
    tick()
  })
  onBeforeUnmount(() => {
    removeEventListener('pointermove', onMove)
    cancelAnimationFrame(frame)
  })
}
