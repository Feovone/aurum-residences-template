import type { ComponentPublicInstance, Ref } from 'vue'

const MOBILE_QUERY = '(max-width: 1023px)'
const MOBILE_TOP_SELECTOR = '.top'
const MOBILE_BOTTOM_SELECTOR = '.disclaimer'

interface CenterBetweenRefs {
  rootRef: Ref<HTMLElement | null>
  topRef: Ref<ComponentPublicInstance | null>
  targetRef: Ref<HTMLElement | null>
  bottomRef: Ref<HTMLElement | null>
}

export const useCenterBetween = ({ rootRef, topRef, targetRef, bottomRef }: CenterBetweenRefs): void => {
  let observer: ResizeObserver | undefined
  const align = (): void => {
    const lockup = topRef.value?.$el as Element | undefined
    const target = targetRef.value
    const legal = bottomRef.value
    if (!lockup || !target || !legal) return
    target.style.translate = ''
    const mobile = window.matchMedia(MOBILE_QUERY).matches
    const top = mobile ? rootRef.value?.querySelector(MOBILE_TOP_SELECTOR) : lockup
    const bottom = mobile ? rootRef.value?.querySelector(MOBILE_BOTTOM_SELECTOR) : legal
    if (!top || !bottom) return
    const middle = (top.getBoundingClientRect().bottom + bottom.getBoundingClientRect().top) / 2
    const rect = target.getBoundingClientRect()
    target.style.translate = `0 ${(middle - (rect.top + rect.height / 2)).toFixed(1)}px`
  }
  onMounted(() => {
    align()
    observer = new ResizeObserver(align)
    if (rootRef.value) observer.observe(rootRef.value)
  })
  onBeforeUnmount(() => observer?.disconnect())
}
