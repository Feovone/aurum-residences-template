const DRIFT_DISTANCE = 0.6
const DRIFT_START = 0.5
const DRIFT_STAGGER = 0.15
const DRIFT_SMOOTHING = 0.35
const MAX_FRAME_SECONDS = 0.1
const FIRST_FRAME_SECONDS = 0.016
const SETTLE_EPSILON = 0.001
const VISIBLE_TOP_RATIO = 1.2

export interface DriftState {
  progress: number[]
  time: number
}

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value))

const easeOutCubic = (value: number): number => 1 - Math.pow(1 - value, 3)

export const isDriftVisible = (rect: DOMRect): boolean =>
  rect.top <= innerHeight * VISIBLE_TOP_RATIO && rect.bottom >= -innerHeight

const frameSeconds = (state: DriftState): number => {
  const now = performance.now() / 1000
  const delta = state.time ? Math.min(MAX_FRAME_SECONDS, now - state.time) : FIRST_FRAME_SECONDS
  state.time = now
  return delta
}

export const applyDrift = (words: HTMLElement[], rect: DOMRect, state: DriftState): boolean => {
  const delta = frameSeconds(state)
  const scroll = clamp01((innerHeight - rect.top) / (innerHeight * (1 - DRIFT_START)))
  let moving = false
  words.forEach((word, index) => {
    const target = clamp01((scroll - index * DRIFT_STAGGER) / (1 - (words.length - 1) * DRIFT_STAGGER))
    let current = state.progress[index] ?? target
    current += (target - current) * (1 - Math.exp(-delta / DRIFT_SMOOTHING))
    if (Math.abs(target - current) < SETTLE_EPSILON) current = target
    else moving = true
    state.progress[index] = current
    const x = ((1 - easeOutCubic(current)) * DRIFT_DISTANCE * innerWidth).toFixed(1)
    word.style.transform = `translate3d(${x}px, 0, 0)`
  })
  return moving
}
