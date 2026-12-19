import type { Ref } from 'vue'

const START_LINK_SELECTOR = "a[href$='#start']"
const WANT_KEYWORDS = ['tour', 'price', 'plan', 'brochure', 'shortlist', 'launch', 'waitlist', 'resale'] as const

export const useWantPreselect = (select: Ref<HTMLSelectElement | null>): void => {
  const onClick = (event: MouseEvent): void => {
    const link = (event.target as Element | null)?.closest?.(START_LINK_SELECTOR)
    const field = select.value
    if (!link || !field) return
    const text = (link.textContent ?? '').toLowerCase()
    const keyword = WANT_KEYWORDS.find((word) => text.includes(word))
    const option = keyword && [...field.options].find((item) => item.text.toLowerCase().includes(keyword))
    if (option) field.value = option.value
  }
  onMounted(() => addEventListener('click', onClick, true))
  onBeforeUnmount(() => removeEventListener('click', onClick, true))
}
