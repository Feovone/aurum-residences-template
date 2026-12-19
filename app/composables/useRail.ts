import type { Ref } from 'vue'
import type { HorizontalLoop } from '~/utils/horizontal-loop'

export interface RailOptions {
  media?: string
  onChange?: (index: number) => void
}

const RAIL_STEP: gsap.TweenVars = { duration: MOTION.durM }

export const useRail = (root: Ref<HTMLElement | null>, { media = 'all', onChange }: RailOptions = {}) => {
  const active = ref(false)
  const loop = shallowRef<HorizontalLoop | null>(null)
  const matchMedia = shallowRef<gsap.MatchMedia | null>(null)

  const setup = (): (() => void) | undefined => {
    const items = root.value ? [...root.value.children].filter((el): el is HTMLElement => el instanceof HTMLElement) : []
    if (items.length < 2) return undefined
    const { timeline, context } = horizontalLoop(items, {
      paused: true,
      draggable: true,
      dragClickables: true,
      keepInset: true,
      onChange: (_item, index) => onChange?.(index),
    })
    loop.value = timeline
    timeline.toIndex(0, { duration: 0 })
    active.value = true
    return () => {
      context.revert()
      gsap.set(items, { clearProps: 'transform' })
      loop.value = null
      active.value = false
    }
  }

  onMounted(() => {
    matchMedia.value = gsap.matchMedia()
    matchMedia.value.add(media, setup)
  })
  onBeforeUnmount(() => {
    matchMedia.value?.revert()
    matchMedia.value = null
  })

  return {
    active,
    next: (): void => { loop.value?.next(RAIL_STEP) },
    prev: (): void => { loop.value?.previous(RAIL_STEP) },
  }
}
