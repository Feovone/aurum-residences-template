import type { Ref } from 'vue'

const TOP_THRESHOLD = 8
const DIRECTION_THRESHOLD = 4
const FLAG_ON = '1'
const FLAG_OFF = ''

export const useHeaderState = (headerRef: Ref<HTMLElement | null>, menuOpen: Ref<boolean>): void => {
  let lastY = 0
  useScrollFrame(() => {
    const header = headerRef.value
    if (!header) return
    const y = window.scrollY
    const delta = y - lastY
    lastY = y
    const atTop = y <= TOP_THRESHOLD
    header.dataset.fill = atTop ? FLAG_OFF : FLAG_ON
    if (atTop || menuOpen.value || delta < -DIRECTION_THRESHOLD) header.dataset.hidden = FLAG_OFF
    else if (delta > DIRECTION_THRESHOLD) header.dataset.hidden = FLAG_ON
  })
}
