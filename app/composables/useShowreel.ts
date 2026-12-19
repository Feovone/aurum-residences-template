import type { Ref } from 'vue'
import { Flip } from 'gsap/Flip'

const DESKTOP_INSET_REM = 3
const MOBILE_INSET_REM = 1
const WIDE_RATIO = 16 / 9
const FLIP_Z_INDEX = 20
const KEY_ESCAPE = 'Escape'

export interface ShowreelBox {
  left: number
  top: number
  width: number
  height: number
}

interface ShowreelRefs {
  card: Ref<HTMLElement | null>
  film: Ref<HTMLVideoElement | null>
}

export const boxStyle = (box: ShowreelBox): Record<string, string> => ({
  left: `${box.left}px`,
  top: `${box.top}px`,
  width: `${box.width}px`,
  height: `${box.height}px`,
})

const fullscreenBox = (): ShowreelBox => {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
  const inset = (isDesktop() ? DESKTOP_INSET_REM : MOBILE_INSET_REM) * rem
  let width = innerWidth - 2 * inset
  let height = width / WIDE_RATIO
  if (height > innerHeight - 2 * inset) {
    height = innerHeight - 2 * inset
    width = height * WIDE_RATIO
  }
  return { left: (innerWidth - width) / 2, top: (innerHeight - height) / 2, width, height }
}

export const useShowreel = (refs: ShowreelRefs, onOpen: () => void) => {
  gsap.registerPlugin(Flip)
  const { lockScroll } = useScrollLock()
  const open = ref(false)
  const closing = ref(false)
  const playing = ref(false)
  const flip = shallowRef<gsap.core.Timeline | null>(null)
  const returnFocus = shallowRef<HTMLElement | null>(null)

  const morph = (box: ShowreelBox | null, done?: () => void): void => {
    const card = refs.card.value
    if (!card) return
    const state = Flip.getState(card)
    flip.value?.kill()
    if (box) Object.assign(card.style, { position: 'fixed', margin: '0' }, boxStyle(box))
    else card.removeAttribute('style')
    if (prefersReducedMotion()) return done?.()
    flip.value = Flip.from(state, {
      zIndex: FLIP_Z_INDEX,
      duration: MOTION.durM,
      ease: 'custom.inOut',
      scale: false,
      onComplete: () => {
        flip.value = null
        done?.()
      },
    })
  }

  const play = (video: HTMLVideoElement): void => {
    video.play().then(() => { playing.value = true }, () => { playing.value = false })
  }

  const show = (): void => {
    const card = refs.card.value
    const video = refs.film.value
    if (!card || !video || open.value || closing.value) return
    returnFocus.value = document.activeElement as HTMLElement | null
    open.value = true
    lockScroll(true)
    morph(fullscreenBox())
    video.currentTime = 0
    onOpen()
    play(video)
    nextTick(() => card.focus())
  }

  const hide = (): void => {
    const card = refs.card.value
    const video = refs.film.value
    if (!card || !video) return
    video.pause()
    playing.value = false
    open.value = false
    closing.value = true
    lockScroll(false)
    returnFocus.value?.focus()
    morph(null, () => {
      card.removeAttribute('style')
      video.currentTime = 0
      closing.value = false
    })
  }

  const togglePlay = (): void => {
    const video = refs.film.value
    if (!video) return
    if (video.paused) play(video)
    else {
      video.pause()
      playing.value = false
    }
  }

  const onKey = (event: KeyboardEvent): void => {
    if (event.key === KEY_ESCAPE) hide()
  }

  const onResize = (): void => {
    if (refs.card.value) Object.assign(refs.card.value.style, boxStyle(fullscreenBox()))
  }

  const listen = (active: boolean): void => {
    const method = active ? 'addEventListener' : 'removeEventListener'
    window[method]('keydown', onKey as EventListener)
    window[method]('resize', onResize)
  }

  watch(open, listen)
  onBeforeUnmount(() => {
    flip.value?.kill()
    listen(false)
  })

  return { open, closing, playing, show, hide, togglePlay }
}
