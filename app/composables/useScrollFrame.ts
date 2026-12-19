const SCROLL_FRAME_EVENT = 'motion:frame'

export const requestScrollFrame = (): void => {
  window.dispatchEvent(new Event(SCROLL_FRAME_EVENT))
}

export const useScrollFrame = (callback: () => void): void => {
  const frame = ref(0)
  const schedule = (): void => {
    if (frame.value) return
    frame.value = requestAnimationFrame(() => {
      frame.value = 0
      callback()
    })
  }
  const events = ['scroll', 'resize', SCROLL_FRAME_EVENT] as const
  onMounted(() => {
    events.forEach((type) => window.addEventListener(type, schedule, { passive: true }))
    schedule()
  })
  onBeforeUnmount(() => {
    events.forEach((type) => window.removeEventListener(type, schedule))
    cancelAnimationFrame(frame.value)
  })
}
