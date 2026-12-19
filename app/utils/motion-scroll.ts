import { DESKTOP_MIN_WIDTH, MOTION, STAGGER_STEP, ScrollTrigger, gsap, prefersReducedMotion } from './motion'
import { revealChars, revealCharsRotate, revealImage, revealLines, revealLinks, revealRise, revealScale, revealWipe } from './motion-reveal'

export type RevealKind = 'h' | 'p' | 'ctn' | 'line' | 'script' | 'link' | 'rise' | 'image'

interface MotionBoundElement extends HTMLElement {
  motionRevealBound?: boolean
  motionParallaxBound?: boolean
}

interface HorizontalScrollHost extends HTMLElement {
  _horizontalTween?: gsap.core.Animation
}

interface RevealGroup {
  trigger: HTMLElement
  items: HTMLElement[]
}

type RemainingDelay = () => number
type GroupHandler = (items: HTMLElement[]) => void

const DEFAULT_START = 'top bottom'
const PROGRESS_ROOT_MARGIN = '20% 0px 20% 0px'
const PARALLAX_IMG_SHIFT = 14.2857
const PARALLAX_IN_SHIFT = 30
const PARALLAX_OUT_DEFAULT = 20
const PARALLAX_OFF = 'off'

const collectGroups = (root: ParentNode, kind: RevealKind): RevealGroup[] => {
  const groups = new Map<HTMLElement, RevealGroup>()
  root.querySelectorAll<MotionBoundElement>(`[data-scroll-reveal-type='${kind}']`).forEach((item) => {
    if (item.motionRevealBound) return
    const trigger = item.closest<HTMLElement>(`[data-scroll-reveal-group='${kind}']`) ?? item
    const group = groups.get(trigger)
    if (group) group.items.push(item)
    else groups.set(trigger, { trigger, items: [item] })
  })
  return [...groups.values()]
}

const hasAncestor = (el: HTMLElement | null, root: ParentNode, test: (node: HTMLElement) => boolean): boolean => {
  let node = el
  while (node && node !== root) {
    if (test(node)) return true
    node = node.parentElement
  }
  return false
}

const isSticky = (node: HTMLElement): boolean => getComputedStyle(node).position === 'sticky'

const isHiddenOrSticky = (node: HTMLElement): boolean => {
  const style = getComputedStyle(node)
  return style.position === 'sticky' || style.display === 'none' || node.inert
}

const showImmediately = (kind: RevealKind, items: HTMLElement[]): void => {
  gsap.set(items, {
    autoAlpha: 1,
    clipPath: 'none',
    ...(kind === 'line' ? {} : { pointerEvents: 'auto', userSelect: 'unset' }),
  })
}

const observeOnce = (el: HTMLElement, onVisible: () => void): void => {
  const observer = new IntersectionObserver((entries) => {
    if (!el.isConnected) observer.disconnect()
    else if (entries.some((entry) => entry.isIntersecting)) {
      observer.disconnect()
      onVisible()
    }
  })
  observer.observe(el)
}

const bindGroup = (root: ParentNode, kind: RevealKind, { trigger, items }: RevealGroup, handler: GroupHandler): void => {
  items.forEach((item) => ((item as MotionBoundElement).motionRevealBound = true))
  if (trigger.getBoundingClientRect().bottom < 0) return showImmediately(kind, items)
  if (hasAncestor(trigger, root, isHiddenOrSticky)) return observeOnce(trigger, () => handler(items))
  const horizontal = trigger.closest<HorizontalScrollHost>('[data-horizontal-scroll]')?._horizontalTween
  if (kind === 'ctn' && !horizontal && trigger.offsetHeight > window.innerHeight) {
    ScrollTrigger.batch(items, { start: DEFAULT_START, once: true, onEnter: (batch) => handler(batch as HTMLElement[]) })
    return
  }
  const startHost = trigger.closest<HTMLElement>('[data-scroll-reveal-start]')
  ScrollTrigger.create({
    trigger: startHost ?? trigger,
    containerAnimation: horizontal,
    start: horizontal ? 'left right' : (startHost?.dataset.scrollRevealStart ?? DEFAULT_START),
    once: true,
    onEnter: () => handler(items),
  })
}

const observeReveals = (root: ParentNode, kind: RevealKind, handler: GroupHandler): void => {
  collectGroups(root, kind).forEach((group) => bindGroup(root, kind, group, handler))
}

const enterDelay = (remaining: RemainingDelay, index = 0): number =>
  MOTION.durDelayReveal + remaining() + index * STAGGER_STEP

const REVEAL_HANDLERS: Record<RevealKind, (remaining: RemainingDelay) => GroupHandler> = {
  h: (remaining) => (items) => items.forEach((el, i) => revealChars(el, { type: 'enter', delay: enterDelay(remaining, i) })),
  p: (remaining) => (items) => items.forEach((el, i) => revealLines(el, { type: 'enter', delay: enterDelay(remaining, i) })),
  script: (remaining) => (items) => items.forEach((el, i) => revealCharsRotate(el, { type: 'enter', delay: enterDelay(remaining, i) })),
  ctn: (remaining) => (items) => { revealScale(items, { type: 'enter', delay: enterDelay(remaining) }) },
  line: (remaining) => (items) => { revealWipe(items, { type: 'enter', delay: enterDelay(remaining) }) },
  link: (remaining) => (items) => { revealLinks(items, 'reveal', enterDelay(remaining)) },
  rise: (remaining) => (items) => { revealRise(items, 'reveal', enterDelay(remaining)) },
  image: (remaining) => (items) => {
    const left = remaining()
    const base = left > 0 ? left + MOTION.durDelayReveal : 0
    items.forEach((el, i) => revealImage(el, { type: 'enter', delay: base + i * STAGGER_STEP }))
  },
}

const REVEAL_ORDER: RevealKind[] = ['h', 'p', 'ctn', 'line', 'script', 'link', 'rise', 'image']

export const initScrollReveals = (root: ParentNode, initialDelay = 0): void => {
  const deadline = performance.now() + initialDelay * 1000
  const remaining: RemainingDelay = () => Math.max(0, (deadline - performance.now()) / 1000)
  REVEAL_ORDER.forEach((kind) => observeReveals(root, kind, REVEAL_HANDLERS[kind](remaining)))
}

const viewportProgress = (rect: DOMRect, height = window.innerHeight): number =>
  Math.max(0, Math.min(1, (height - rect.top) / (height + rect.height)))

const driveByProgress = (wrapper: HTMLElement, tween: gsap.core.Tween): void => {
  const update = (): void => { tween.progress(viewportProgress(wrapper.getBoundingClientRect())) }
  const observer = new IntersectionObserver(
    (entries) => {
      if (!wrapper.isConnected) {
        observer.disconnect()
        gsap.ticker.remove(update)
        return
      }
      if (entries.some((entry) => entry.isIntersecting)) gsap.ticker.add(update)
      else gsap.ticker.remove(update)
    },
    { rootMargin: PROGRESS_ROOT_MARGIN },
  )
  observer.observe(wrapper)
}

interface ParallaxSpec {
  selector: string
  from: (el: HTMLElement) => number
  to: (el: HTMLElement) => number
  trigger: Pick<ScrollTrigger.Vars, 'start' | 'end'>
  immediateRender?: boolean
}

const PARALLAX_SPECS: ParallaxSpec[] = [
  { selector: '[data-parallax-img]', from: () => -PARALLAX_IMG_SHIFT, to: () => PARALLAX_IMG_SHIFT, trigger: { start: 'top bottom' } },
  { selector: '[data-parallax-img-in]', from: () => -PARALLAX_IN_SHIFT, to: () => 0, trigger: { start: 'top bottom', end: 'bottom bottom' } },
  {
    selector: '[data-parallax-img-out]',
    from: () => 0,
    to: (el) => Number(el.dataset.parallaxImgOut) || PARALLAX_OUT_DEFAULT,
    trigger: { start: 'top top', end: 'bottom top' },
    immediateRender: false,
  },
]

const parallaxAllowed = (wrapper: HTMLElement | null, mobile: boolean): wrapper is HTMLElement =>
  !!wrapper && !(mobile && wrapper.dataset.mob === PARALLAX_OFF) && !(!mobile && wrapper.dataset.desk === PARALLAX_OFF)

const bindParallax = (root: ParentNode, el: MotionBoundElement, spec: ParallaxSpec, mobile: boolean): void => {
  const wrapper = el.closest<HTMLElement>('[data-parallax-w]')
  if (el.motionParallaxBound || !parallaxAllowed(wrapper, mobile)) return
  el.motionParallaxBound = true
  const from = { yPercent: spec.from(el), translateZ: 10 }
  const to = { yPercent: spec.to(el), translateZ: 10, ease: 'none' }
  if (hasAncestor(wrapper, root, isSticky)) {
    driveByProgress(wrapper, gsap.fromTo(el, from, { ...to, paused: true }))
    return
  }
  gsap.fromTo(el, from, {
    ...to,
    immediateRender: spec.immediateRender,
    scrollTrigger: { trigger: wrapper, scrub: true, ...spec.trigger },
  })
}

export const initParallax = (root: ParentNode): void => {
  if (prefersReducedMotion()) return
  const mobile = window.innerWidth < DESKTOP_MIN_WIDTH
  PARALLAX_SPECS.forEach((spec) => {
    root.querySelectorAll<HTMLElement>(spec.selector).forEach((el) => bindParallax(root, el, spec, mobile))
  })
}
