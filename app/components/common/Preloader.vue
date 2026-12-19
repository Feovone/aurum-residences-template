<script setup lang="ts">
const INTRO_DURATION = 2.2
const INTRO_HOLD_RATIO = 0.7
const LIFT_FLAG_RATIO = 0.55
const SESSION_KEY = 'firstLoadInCurrentSession'
const LABEL = 'Preconstruction condo concierge'

const { lockScroll } = useScrollLock()
const { removeMasterPreloader, initCommonAnimations } = useAnimations()
const preloaderState = useState<boolean>(STATE_KEY.preloader)
const lifting = useState<boolean>(STATE_KEY.preloaderLifting, () => false)

const preloaderEl = useTemplateRef<HTMLElement>('preloaderEl')
const lockupEl = useTemplateRef<HTMLElement>('lockupEl')
const barEl = useTemplateRef<HTMLElement>('barEl')
const labelEl = useTemplateRef<HTMLElement>('labelEl')
const counterEl = useTemplateRef<HTMLElement>('counterEl')
const timeline = shallowRef<gsap.core.Timeline | null>(null)

const finish = (): void => {
  ScrollTrigger.refresh()
  lockScroll(false)
  preloaderState.value = false
}

const appendLift = (tl: gsap.core.Timeline, el: HTMLElement): void => {
  tl.add(() => { initCommonAnimations() })
    .call(() => {
      coverWithShutter()
      gsap.set(el, { autoAlpha: 0 })
    })
    .add(liftShutter())
  const page = document.querySelector(PAGE_ROOT_SELECTOR)
  if (page) tl.add(slideInPage(page), '<')
  tl.call(() => { lifting.value = true }, undefined, `<${SHUTTER_LIFT_DURATION * LIFT_FLAG_RATIO}`).call(finish)
}

const playQuick = (): void => {
  const el = preloaderEl.value
  if (!el) return
  if (prefersReducedMotion()) {
    gsap.set(el, { autoAlpha: 0 })
    gsap.set('[data-transition-panel]', { opacity: 0 })
    initCommonAnimations()
    finish()
    return
  }
  timeline.value = gsap.timeline()
  appendLift(timeline.value, el)
}

const countUp = (tl: gsap.core.Timeline, bar: HTMLElement, counter: HTMLElement): void => {
  const progress = { value: 0, counting: false }
  const counterIn = revealCharsRotate(counter, { type: 'enter', delay: 0, duration: 'durS' })
  const holdAt = INTRO_DURATION * INTRO_HOLD_RATIO
  tl.add(counterIn, 0)
    .call(() => {
      progress.counting = true
      revertSplit(counter)
    }, undefined, counterIn.totalDuration())
    .to(progress, {
      value: 1,
      duration: INTRO_DURATION,
      ease: EASE.inOut,
      onStart: () => sessionStorage.setItem(SESSION_KEY, 'true'),
      onUpdate: () => {
        gsap.set(bar, { scaleX: progress.value })
        if (progress.counting) counter.textContent = `${Math.round(progress.value * 100)}%`
      },
    }, 0)
    .call(() => {
      progress.counting = false
      revealCharsRotate(counter, { type: 'leave' })
    }, undefined, holdAt)
}

const playIntro = (): void => {
  const [el, lockup, bar, label, counter] = [preloaderEl.value, lockupEl.value, barEl.value, labelEl.value, counterEl.value]
  if (!el || !lockup || !bar || !label || !counter) return
  if (prefersReducedMotion()) {
    timeline.value = gsap.timeline().to(el, { autoAlpha: 0, duration: 0.3, ease: EASE.inOut, delay: 0.3, onStart: () => { initCommonAnimations() }, onComplete: finish })
    return
  }
  const holdAt = INTRO_DURATION * INTRO_HOLD_RATIO
  const tl = gsap.timeline()
    .to(lockup, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: MOTION.durL, ease: EASE.out }, 0)
    .add(revealLines(label, { type: 'enter', delay: 0 }), 0)
  countUp(tl, bar, counter)
  tl.add(revealLines(label, { type: 'leave' }), holdAt)
    .to(lockup, { y: '-1.5rem', autoAlpha: 0, duration: MOTION.durM, ease: EASE.in }, holdAt)
  timeline.value = tl
  appendLift(tl, el)
}

onMounted(() => {
  const firstLoad = !sessionStorage.getItem(SESSION_KEY)
  document.fonts.ready.then(() => {
    removeMasterPreloader()
    if (firstLoad) return playIntro()
    coverWithShutter()
    if (preloaderEl.value) gsap.set(preloaderEl.value, { autoAlpha: 0 })
    playQuick()
  })
})

onBeforeUnmount(() => timeline.value?.kill())
</script>

<template>
  <div id="preloader" ref="preloaderEl" class="preloader" role="status">
    <span class="sr-only">Loading</span>
    <div class="stage">
      <div ref="lockupEl" class="lockup-mask">
        <IconLockup class="lockup" />
      </div>
      <div class="hairline">
        <span ref="barEl" class="bar" />
      </div>
    </div>
    <p ref="labelEl" class="label t-label" data-el-type="p">{{ LABEL }}</p>
    <p ref="counterEl" class="counter t-step" aria-hidden="true">0%</p>
  </div>
</template>

<style scoped>
.preloader{background:var(--g-navy);color:var(--c-white);display:grid;height:100dvh;left:0;overflow:hidden;place-items:center;position:fixed;top:0;width:100%;z-index:1001}
.stage{display:grid;justify-items:center}
.lockup-mask{clip-path:inset(0 0 100% 0);transform:translateY(1.5rem);width:13rem}
@media (max-width:1023px){.lockup-mask{width:11rem}}
.lockup{display:block;height:auto;width:100%}
.hairline{background:var(--c-w10);height:1px;margin-top:2.5rem;position:relative;width:13rem}
@media (max-width:1023px){.hairline{width:11rem}}
.bar{background:var(--c-white);inset:0;position:absolute;transform:scaleX(0);transform-origin:left center}
.label{left:var(--seg-pad);max-width:20rem}
.counter,.label{bottom:var(--seg-pad);position:absolute}
.counter{font-variant-numeric:tabular-nums;right:var(--seg-pad)}
</style>
