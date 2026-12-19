import { CustomEase } from 'gsap/CustomEase'
import { Flip } from 'gsap/Flip'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { SplitText } from 'gsap/SplitText'

const RESIZE_RESET_MS = 200

export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, CustomEase, SplitText, Flip)
  Object.entries(CUSTOM_EASES).forEach(([name, curve]) => CustomEase.create(name, curve))
  const resize = { width: window.innerWidth, timer: 0 }
  window.addEventListener('resize', () => {
    if (window.innerWidth === resize.width) return
    resize.width = window.innerWidth
    window.clearTimeout(resize.timer)
    resize.timer = window.setTimeout(resetRisenLines, RESIZE_RESET_MS)
  })
})
