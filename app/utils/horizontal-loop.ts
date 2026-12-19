import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { EASE, gsap } from './motion'

export interface HorizontalLoopOptions {
  paused?: boolean
  draggable?: boolean
  dragClickables?: boolean
  keepInset?: boolean
  speed?: number
  paddingRight?: number
  onChange?: (item: HTMLElement, index: number) => void
}

export interface HorizontalLoop extends gsap.core.Timeline {
  toIndex: (index: number, vars?: gsap.TweenVars) => gsap.core.Tween | gsap.core.Timeline
  next: (vars?: gsap.TweenVars) => gsap.core.Tween | gsap.core.Timeline
  previous: (vars?: gsap.TweenVars) => gsap.core.Tween | gsap.core.Timeline
  closestIndex: (setCurrent?: boolean) => number
  current: () => number
}

interface LoopGeometry {
  widths: number[]
  xPercents: number[]
  spaceBefore: number[]
  times: number[]
  totalWidth: number
  startX: number
}

interface LoopState {
  items: HTMLElement[]
  tl: HorizontalLoop
  geo: LoopGeometry
  pixelsPerSecond: number
  options: HorizontalLoopOptions
  curIndex: number
  indexIsDirty: boolean
  proxy: HTMLElement | null
  wrapTime: (value: number) => number
}

const PIXELS_PER_SECOND = 100

const measure = (state: LoopState): void => {
  const { items, geo } = state
  let prevRect = items[0]!.parentElement!.getBoundingClientRect()
  items.forEach((el, i) => {
    geo.widths[i] = parseFloat(String(gsap.getProperty(el, 'width', 'px')))
    geo.xPercents[i] = (parseFloat(String(gsap.getProperty(el, 'x', 'px'))) / geo.widths[i]!) * 100 + Number(gsap.getProperty(el, 'xPercent'))
    const rect = el.getBoundingClientRect()
    geo.spaceBefore[i] = rect.left - (i ? prevRect.right : prevRect.left)
    prevRect = rect
  })
  gsap.set(items, { xPercent: (i: number) => geo.xPercents[i] ?? 0 })
  const last = items.length - 1
  const lastEl = items[last]!
  geo.totalWidth = lastEl.offsetLeft + (geo.xPercents[last]! / 100) * geo.widths[last]! - geo.startX + geo.spaceBefore[0]!
    + lastEl.offsetWidth * Number(gsap.getProperty(lastEl, 'scaleX')) + (state.options.paddingRight ?? 0)
}

const populateTimeline = (state: LoopState): void => {
  const { items, geo, tl, pixelsPerSecond: pps } = state
  tl.clear()
  items.forEach((el, i) => {
    const curX = (geo.xPercents[i]! / 100) * geo.widths[i]!
    const distanceToStart = el.offsetLeft + curX - geo.startX + geo.spaceBefore[0]!
    const distanceToLoop = distanceToStart + geo.widths[i]! * Number(gsap.getProperty(el, 'scaleX'))
    tl.to(el, { xPercent: ((curX - distanceToLoop) / geo.widths[i]!) * 100, duration: distanceToLoop / pps }, 0)
      .fromTo(
        el,
        { xPercent: ((curX - distanceToLoop + geo.totalWidth) / geo.widths[i]!) * 100 },
        { xPercent: geo.xPercents[i]!, duration: (curX - distanceToLoop + geo.totalWidth - curX) / pps, immediateRender: false },
        distanceToLoop / pps,
      )
      .add(`label${i}`, distanceToStart / pps)
    geo.times[i] = distanceToStart / pps
  })
  state.wrapTime = gsap.utils.wrap(0, tl.duration())
}

const applyInset = (state: LoopState): void => {
  if (!state.options.keepInset) return
  state.geo.times.forEach((_, i) => {
    state.geo.times[i] = state.wrapTime(Number(state.tl.labels[`label${i}`]) - state.geo.spaceBefore[0]! / state.pixelsPerSecond)
  })
}

const closestTime = (values: number[], value: number, wrap: number): number => {
  let closest = 1e10
  let index = 0
  values.forEach((v, i) => {
    let d = Math.abs(v - value)
    if (d > wrap / 2) d = wrap - d
    if (d < closest) {
      closest = d
      index = i
    }
  })
  return index
}

const refreshLoop = (state: LoopState, deep: boolean): void => {
  const progress = state.tl.progress()
  state.tl.progress(0, true)
  measure(state)
  if (deep) populateTimeline(state)
  applyInset(state)
  state.tl.progress(progress, true)
}

const toIndex = (state: LoopState, target: number, vars: gsap.TweenVars = {}): gsap.core.Tween | gsap.core.Timeline => {
  const { tl, items } = state
  const length = items.length
  const tweenVars: gsap.TweenVars = { ease: EASE.out, ...vars }
  let index = target
  if (Math.abs(index - state.curIndex) > length / 2) index += index > state.curIndex ? -length : length
  const newIndex = gsap.utils.wrap(0, length, index)
  let time = state.geo.times[newIndex]!
  if (time > tl.time() !== index > state.curIndex && index !== state.curIndex) time += tl.duration() * (index > state.curIndex ? 1 : -1)
  if (time < 0 || time > tl.duration()) tweenVars.modifiers = { time: state.wrapTime }
  state.curIndex = newIndex
  tweenVars.overwrite = true
  if (state.proxy) gsap.killTweensOf(state.proxy)
  if (tweenVars.duration === 0) return tl.time(state.wrapTime(time))
  return tl.tweenTo(time, tweenVars)
}

const attachApi = (state: LoopState): void => {
  const { tl } = state
  tl.toIndex = (index, vars) => toIndex(state, index, vars)
  tl.closestIndex = (setCurrent) => {
    const index = closestTime(state.geo.times, tl.time(), tl.duration())
    if (setCurrent) {
      state.curIndex = index
      state.indexIsDirty = false
    }
    return index
  }
  tl.current = () => (state.indexIsDirty ? tl.closestIndex(true) : state.curIndex)
  tl.next = (vars) => toIndex(state, tl.current() + 1, vars)
  tl.previous = (vars) => toIndex(state, tl.current() - 1, vars)
}

const snapTime = (state: LoopState, value: number, ratio: number): number => {
  const { tl } = state
  const time = -(value * ratio) * tl.duration()
  const wrapped = state.wrapTime(time)
  let snapped = state.geo.times[closestTime(state.geo.times, wrapped, tl.duration())]! - wrapped
  if (Math.abs(snapped) > tl.duration() / 2) snapped += snapped < 0 ? tl.duration() : -tl.duration()
  return (time + snapped) / tl.duration() / -ratio
}

const makeDraggable = (state: LoopState): void => {
  const { tl, items } = state
  const proxy = document.createElement('div')
  const wrapProgress = gsap.utils.wrap(0, 1)
  const drag: { ratio: number, startProgress: number, wasPlaying: boolean, instance: Draggable | null } = { ratio: 1, startProgress: 0, wasPlaying: false, instance: null }
  state.proxy = proxy
  const align = (): void => {
    const self = drag.instance
    if (self) tl.progress(wrapProgress(drag.startProgress + (self.startX - self.x) * drag.ratio))
  }
  drag.instance = Draggable.create(proxy, {
    trigger: items[0]!.parentElement!,
    type: 'x',
    dragClickables: !!state.options.dragClickables,
    overshootTolerance: 0,
    inertia: true,
    onPressInit() {
      gsap.killTweensOf(tl)
      drag.wasPlaying = !tl.paused()
      tl.pause()
      drag.startProgress = tl.progress()
      refreshLoop(state, false)
      drag.ratio = 1 / state.geo.totalWidth
      gsap.set(proxy, { x: drag.startProgress / -drag.ratio })
    },
    onDrag: align,
    onThrowUpdate: align,
    snap: (value: number) => snapTime(state, value, drag.ratio),
    onRelease: () => {
      tl.closestIndex(true)
      if (drag.instance?.isThrowing) state.indexIsDirty = true
    },
    onThrowComplete: () => {
      tl.closestIndex(true)
      if (drag.wasPlaying) tl.play()
    },
  })[0] ?? null
}

const createState = (items: HTMLElement[], options: HorizontalLoopOptions): LoopState => {
  const tl = gsap.timeline({
    paused: options.paused,
    defaults: { ease: 'none' },
    onReverseComplete: () => { tl.totalTime(tl.rawTime() + tl.duration() * 100) },
  }) as HorizontalLoop
  return {
    items,
    tl,
    geo: { widths: [], xPercents: [], spaceBefore: [], times: [], totalWidth: 0, startX: items[0]!.offsetLeft },
    pixelsPerSecond: (options.speed ?? 1) * PIXELS_PER_SECOND,
    options,
    curIndex: 0,
    indexIsDirty: false,
    proxy: null,
    wrapTime: (value: number) => value,
  }
}

const watchChanges = (state: LoopState): void => {
  const { tl, options } = state
  const onChange = options.onChange
  if (!onChange) return
  const tracker = { last: state.curIndex }
  tl.eventCallback('onUpdate', () => {
    const index = tl.closestIndex()
    if (index === tracker.last) return
    tracker.last = index
    onChange(state.items[index]!, index)
  })
}

export const horizontalLoop = (items: HTMLElement[], options: HorizontalLoopOptions = {}): { timeline: HorizontalLoop, context: gsap.Context } => {
  gsap.registerPlugin(Draggable, InertiaPlugin)
  const holder: { timeline: HorizontalLoop | null } = { timeline: null }
  const context = gsap.context(() => {
    const state = createState(items, options)
    const onResize = (): void => refreshLoop(state, !(state.proxy && Draggable.get(state.proxy)?.isDragging))
    gsap.set(items, { x: 0 })
    refreshLoop(state, true)
    attachApi(state)
    state.tl.progress(1, true).progress(0, true)
    if (options.draggable) makeDraggable(state)
    watchChanges(state)
    state.tl.closestIndex(true)
    options.onChange?.(items[state.curIndex]!, state.curIndex)
    window.addEventListener('resize', onResize)
    holder.timeline = state.tl
    return () => window.removeEventListener('resize', onResize)
  })
  return { timeline: holder.timeline!, context }
}
