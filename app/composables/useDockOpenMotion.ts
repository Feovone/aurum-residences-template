import type { Ref } from 'vue'

const LINK_SELECTOR = 'a'
const INDICATOR_SELECTOR = '.indicator'
const LIFT_PROPERTY = '--lift'
const ZERO_LIFT = '0px'
const DOCK_EASE = 'custom.out'

const neighboursByDistance = (links: HTMLElement[], current: number): HTMLElement[] =>
  links
    .map((element, index) => ({ element, distance: Math.abs(index - current) }))
    .filter(({ distance }) => distance > 0)
    .sort((a, b) => a.distance - b.distance)
    .map(({ element }) => element)

export const useDockOpenMotion = (
  open: Ref<boolean>,
  currentIndex: Ref<number>,
  toggleRef: Ref<HTMLElement | null>,
  rowRef: Ref<HTMLElement | null>,
): void => {
  watch(open, (isOpen) => {
    const toggle = toggleRef.value
    const row = rowRef.value
    const links = row ? [...row.querySelectorAll<HTMLElement>(LINK_SELECTOR)] : []
    const active = links[currentIndex.value]
    const indicator = row?.querySelector<HTMLElement>(INDICATOR_SELECTOR)
    if (!toggle || !active || !indicator) return
    const targets = [active, indicator]
    if (prefersReducedMotion()) {
      gsap.set(targets, { [LIFT_PROPERTY]: ZERO_LIFT })
      return
    }
    if (!isOpen) return
    gsap.set(links, { [LIFT_PROPERTY]: ZERO_LIFT })
    const lift = toggle.getBoundingClientRect().top - active.getBoundingClientRect().top
    gsap.fromTo(targets, { [LIFT_PROPERTY]: `${lift}px` }, {
      [LIFT_PROPERTY]: ZERO_LIFT, duration: MOTION.durS, ease: DOCK_EASE, overwrite: true,
    })
    const neighbours = neighboursByDistance(links, currentIndex.value)
    if (neighbours.length) revealScale(neighbours, { type: 'enter', delay: 0, duration: 'durS' })
  }, { flush: 'post' })
}
