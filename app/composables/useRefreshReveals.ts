import type { Ref } from 'vue'

export const useRefreshReveals = (root: Ref<HTMLElement | null>) => {
  const { initReveals, initSnapSections } = useAnimations()
  const refresh = async (): Promise<void> => {
    await nextTick()
    if (!root.value) return
    initReveals(root.value)
    initSnapSections()
    ScrollTrigger.refresh()
  }
  return { refresh }
}
