import type { Ref } from 'vue'

const LINK_SELECTOR = 'a'

interface DockLayoutRefs {
  open: Ref<boolean>
  currentIndex: Ref<number>
  toggleRef: Ref<HTMLElement | null>
  listRef: Ref<HTMLElement | null>
  rowRef: Ref<HTMLElement | null>
  ctaRef: Ref<HTMLElement | null>
}

const toEven = (value: number): number => Math.ceil(value / 2) * 2

export const useDockLayout = (refs: DockLayoutRefs) => {
  const indicator = reactive({ y: 0, h: 0 })
  const size = reactive({ w: 0, h: 0 })
  const ctaWidth = ref(0)

  const measure = (): void => {
    const toggle = refs.toggleRef.value
    const list = refs.listRef.value
    const row = refs.rowRef.value
    if (!toggle || !list || !row) return
    const padding = parseFloat(getComputedStyle(list).paddingTop) * 2
    if (refs.open.value) {
      size.w = toEven(row.getBoundingClientRect().width + padding)
      size.h = row.offsetHeight + padding
    } else {
      size.w = toEven(toggle.getBoundingClientRect().width)
      size.h = toggle.offsetHeight
    }
    const link = row.querySelectorAll<HTMLElement>(LINK_SELECTOR)[refs.currentIndex.value]
    if (link) {
      indicator.y = link.offsetTop
      indicator.h = link.offsetHeight
    }
    if (refs.ctaRef.value) ctaWidth.value = Math.ceil(refs.ctaRef.value.getBoundingClientRect().width)
  }

  watch([refs.open, refs.currentIndex], measure, { flush: 'post' })
  onMounted(() => {
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
  })
  onBeforeUnmount(() => window.removeEventListener('resize', measure))

  const style = computed<Record<string, string>>(() => ({
    ...(size.w ? { '--dock-w': `${size.w}px`, '--dock-h': `${size.h}px` } : {}),
    '--cta-w': `${ctaWidth.value}px`,
  }))

  return { indicator, style, measure }
}
