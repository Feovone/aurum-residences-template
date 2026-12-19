import type { Ref } from 'vue'
import type { DockSection } from '#shared/types/dock'

const TONE_SELECTOR = '[data-tone]'
const TONE_ATTRIBUTE = 'data-tone'
const DARK_TONE = 'dark'
const ON_DARK_ATTRIBUTE = 'data-on-dark'

interface DockTrackingRefs {
  sections: Ref<DockSection[]>
  activeIndex: Ref<number>
  barRef: Ref<HTMLElement | null>
  ctaRef: Ref<HTMLElement | null>
  navRef: Ref<HTMLElement | null>
}

const byId = (section: DockSection | undefined): HTMLElement | null =>
  section ? document.getElementById(section.id) : null

const findActiveIndex = (sections: DockSection[], middle: number): number => {
  let index = -1
  sections.forEach((section, position) => {
    const element = byId(section)
    if (element && element.getBoundingClientRect().top <= middle) index = position
  })
  const last = byId(sections[sections.length - 1])
  if (index === sections.length - 1 && last && last.getBoundingClientRect().bottom < middle) index = sections.length
  return index
}

const updateProgress = (sections: DockSection[], bar: HTMLElement | null, middle: number): void => {
  const first = byId(sections[0])
  const last = byId(sections[sections.length - 1])
  if (!first || !last || !bar) return
  const top = first.getBoundingClientRect().top
  const span = last.getBoundingClientRect().bottom - top
  const progress = span > 0 ? Math.min(1, Math.max(0, (middle - top) / span)) : 0
  bar.style.transform = `scaleX(${progress})`
}

const updateCtaTone = (cta: HTMLElement | null, nav: HTMLElement | null): void => {
  if (!cta) return
  const rect = cta.getBoundingClientRect()
  const under = document
    .elementsFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)
    .find((element) => !cta.contains(element) && !nav?.contains(element))
  cta.toggleAttribute(ON_DARK_ATTRIBUTE, under?.closest(TONE_SELECTOR)?.getAttribute(TONE_ATTRIBUTE) === DARK_TONE)
}

export const useDockTracking = (refs: DockTrackingRefs, onChange: (index: number) => void): void => {
  let lastIndex = -1
  useScrollFrame(() => {
    const middle = window.innerHeight / 2
    const sections = refs.sections.value
    const index = findActiveIndex(sections, middle)
    updateProgress(sections, refs.barRef.value, middle)
    updateCtaTone(refs.ctaRef.value, refs.navRef.value)
    if (index === lastIndex) return
    lastIndex = index
    refs.activeIndex.value = index
    onChange(index)
  })
}
