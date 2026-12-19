import type { Ref } from 'vue'

const SEEK_STEP_SECONDS = 5
const KEY_RIGHT = 'ArrowRight'
const KEY_LEFT = 'ArrowLeft'
const SECONDS_PER_MINUTE = 60

export const formatClock = (seconds: number): string =>
  `${Math.floor(seconds / SECONDS_PER_MINUTE)}:${String(Math.floor(seconds % SECONDS_PER_MINUTE)).padStart(2, '0')}`

export const useVideoScrub = (film: Ref<HTMLVideoElement | null>, track: Ref<HTMLElement | null>) => {
  const time = reactive({ now: 0, total: 0 })
  const dragging = ref(false)
  const progress = computed(() => (time.total ? `${(time.now / time.total) * 100}%` : '0%'))

  const seekTo = (clientX: number): void => {
    const video = film.value
    const bar = track.value
    if (!video || !bar || !video.duration) return
    const rect = bar.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    video.currentTime = ratio * video.duration
    time.now = video.currentTime
  }

  const onPointerDown = (event: PointerEvent): void => {
    dragging.value = true
    ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
    seekTo(event.clientX)
  }

  const onPointerMove = (event: PointerEvent): void => {
    if (dragging.value) seekTo(event.clientX)
  }

  const onPointerUp = (): void => {
    dragging.value = false
  }

  const onKeydown = (event: KeyboardEvent): void => {
    const video = film.value
    if (!video || !video.duration) return
    const step = event.key === KEY_RIGHT ? SEEK_STEP_SECONDS : event.key === KEY_LEFT ? -SEEK_STEP_SECONDS : 0
    if (!step) return
    event.preventDefault()
    video.currentTime = Math.min(video.duration, Math.max(0, video.currentTime + step))
    time.now = video.currentTime
  }

  const reset = (): void => {
    const video = film.value
    if (video?.duration) Object.assign(time, { now: 0, total: video.duration })
  }

  const onMetadata = (event: Event): void => {
    time.total = (event.currentTarget as HTMLVideoElement).duration
  }

  const onTimeUpdate = (event: Event): void => {
    time.now = (event.currentTarget as HTMLVideoElement).currentTime
  }

  return { time, progress, reset, onPointerDown, onPointerMove, onPointerUp, onKeydown, onMetadata, onTimeUpdate }
}
