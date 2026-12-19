const LABEL_SELECTOR = '.label'
const AFTER_PSEUDO = '::after'
const HALF = 0.5
const PIXEL_NUDGE = 0.5

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value))

export const trackProgress = (track: HTMLElement, count: number): number | null => {
  const rect = track.getBoundingClientRect()
  const scrollable = rect.height - innerHeight
  if (scrollable <= 0 || rect.bottom < 0 || rect.top > innerHeight) return null
  const progress = clamp01(-rect.top / scrollable)
  return Math.min(count - 1, Math.max(0, progress * count - HALF))
}

const cellLeft = (line: HTMLElement, index: number): number =>
  line.offsetLeft + ((line.children[index] as HTMLElement | undefined)?.offsetLeft ?? 0)

const dotX = (line: HTMLElement, position: number, count: number): number => {
  const floor = Math.floor(position)
  if (floor >= count - 1) return cellLeft(line, count - 1)
  const from = cellLeft(line, floor)
  return from + (cellLeft(line, floor + 1) - from) * (position - floor)
}

export const placeDot = (line: HTMLElement, dot: HTMLElement, position: number, count: number): boolean => {
  const label = line.children[0]?.querySelector(LABEL_SELECTOR)
  const parent = dot.offsetParent
  if (!label || !parent) return false
  const y = label.getBoundingClientRect().top - parent.getBoundingClientRect().top + PIXEL_NUDGE
    - dot.getBoundingClientRect().height / 2
  dot.style.transform = `translate3d(${dotX(line, position, count).toFixed(1)}px, ${y}px, 0)`
  return true
}

export const fillLabels = (line: HTMLElement, dot: HTMLElement, count: number): void => {
  const dotRect = dot.getBoundingClientRect()
  const center = dotRect.left + dotRect.width / 2
  for (let index = 0; index < count; index++) {
    const label = line.children[index]?.querySelector<HTMLElement>(LABEL_SELECTOR)
    if (!label) continue
    const rect = label.getBoundingClientRect()
    const after = getComputedStyle(label, AFTER_PSEUDO)
    const left = parseFloat(after.left) || 0
    const width = rect.width - left - (parseFloat(after.right) || 0)
    label.style.setProperty('--fill', clamp01((center - (rect.left + left)) / width).toFixed(4))
  }
}
