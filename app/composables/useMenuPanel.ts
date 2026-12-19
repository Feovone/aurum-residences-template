import type { Ref } from 'vue'

const CONTACT_DELAY = 0.4
const CLOSED_CLIP = 'inset(0 0 100% 0)'
const OPEN_CLIP = 'inset(0 0 0% 0)'
const LINK_SELECTOR = '.list .link'
const CONTACT_LABEL_SELECTOR = '.contacts dt'
const CONTACT_LINK_SELECTOR = '.contacts a'
const MENU_BUTTON_ID = 'menu-open-btn'
const LINKS_OFFSET = 0.15
const OPEN_LINK_STAGGER = 0.06
const CLOSE_LINK_STAGGER = 0.03
const FOCUS_VISIBLE = ':focus-visible'

const query = (root: HTMLElement, selector: string): HTMLElement[] => [...root.querySelectorAll<HTMLElement>(selector)]

export const useMenuPanel = (
  panelRef: Ref<HTMLElement | null>,
  closeRef: Ref<HTMLElement | null>,
  isOpen: Ref<boolean>,
) => {
  const crossed = ref(false)
  let timeline: gsap.core.Timeline | null = null
  let wasOpened = false
  let restoreFocus = false

  const revealContacts = (panel: HTMLElement): void => {
    maskReveal(query(panel, CONTACT_LABEL_SELECTOR), 'reveal', CONTACT_DELAY)
    maskReveal(query(panel, CONTACT_LINK_SELECTOR), 'reveal', CONTACT_DELAY)
  }

  const animateOpen = (panel: HTMLElement): void => {
    timeline?.kill()
    timeline = gsap.timeline()
    timeline.fromTo(panel, { clipPath: CLOSED_CLIP }, { clipPath: OPEN_CLIP, duration: MOTION.durM, ease: 'custom.inOut' }, 0)
    timeline.add(maskReveal(query(panel, LINK_SELECTOR), 'reveal', 0, { duration: MOTION.durM, stagger: OPEN_LINK_STAGGER }), LINKS_OFFSET)
    revealContacts(panel)
  }

  const animateClose = (panel: HTMLElement): void => {
    timeline?.kill()
    maskReveal([...query(panel, CONTACT_LABEL_SELECTOR), ...query(panel, CONTACT_LINK_SELECTOR)], 'hide')
    timeline = gsap.timeline({
      onComplete: () => {
        panel.hidden = true
        if (restoreFocus) document.getElementById(MENU_BUTTON_ID)?.focus()
      },
    })
    timeline.add(maskReveal(query(panel, LINK_SELECTOR), 'hide', 0, { stagger: CLOSE_LINK_STAGGER }), 0)
    timeline.to(panel, { clipPath: CLOSED_CLIP, duration: MOTION.durM, ease: 'custom.in' }, LINKS_OFFSET)
  }

  const open = (panel: HTMLElement): void => {
    panel.hidden = false
    wasOpened = true
    crossed.value = false
    requestAnimationFrame(() => requestAnimationFrame(() => { crossed.value = isOpen.value }))
    restoreFocus = document.activeElement?.matches(FOCUS_VISIBLE) ?? false
    if (restoreFocus) nextTick(() => closeRef.value?.focus())
    if (!prefersReducedMotion()) animateOpen(panel)
  }

  const close = (panel: HTMLElement): void => {
    crossed.value = false
    if (!wasOpened) return
    if (prefersReducedMotion()) panel.hidden = true
    else animateClose(panel)
  }

  watch(isOpen, (value) => {
    const panel = panelRef.value
    if (!panel) return
    if (value) open(panel)
    else close(panel)
  })

  onBeforeUnmount(() => timeline?.kill())

  return { crossed }
}
