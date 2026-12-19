<script setup lang="ts">
import type { Image } from '#shared/types/common'

const props = defineProps<{ images: Image[] }>()

const DESKTOP_CURVE = 1.4
const MOBILE_CURVE = 1.6
const MIN_K = 0.001

const rootRef = useTemplateRef<HTMLElement>('rootRef')
const numRef = useTemplateRef<HTMLElement>('numRef')
const current = ref(0)
const swapToken = ref(0)
const id = useId()
const slider = useSlider({
  wrapper: `[data-slider="${id}"]`,
  loop: true,
  showByTrigger: { trigger: `[data-slider="${id}"]`, start: 'top bottom' },
})

const clamp = (value: number): number => Math.min(1, Math.max(0, value))

const updateDepth = (): void => {
  const root = rootRef.value
  if (!root || prefersReducedMotion()) return
  const rect = root.getBoundingClientRect()
  const vh = window.innerHeight
  const depth = isDesktop()
    ? (1 - clamp((vh - rect.top) / vh)) ** DESKTOP_CURVE
    : (1 - clamp((vh - rect.top) / ((vh + rect.height) / 2))) ** MOBILE_CURVE
  root.style.setProperty('--k', depth > MIN_K ? depth.toFixed(4) : '0')
}

const step = (direction: number): void => {
  if (props.images.length < 2) return
  if (direction > 0) slider.next()
  else slider.prev()
}

const setNumber = (el: HTMLElement, index: number): void => {
  revertSplit(el)
  el.textContent = String(index + 1)
}

const swapNumber = (index: number): void => {
  current.value = index
  const el = numRef.value
  if (!el) return
  if (prefersReducedMotion()) {
    setNumber(el, index)
    return
  }
  const token = ++swapToken.value
  revealCharsRotate(el, { type: 'leave' }).eventCallback('onComplete', () => {
    if (token !== swapToken.value) return
    setNumber(el, index)
    revealCharsRotate(el, { type: 'enter', delay: 0, duration: 'durM' })
  })
}

const KEY_STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 }

const onKeydown = (event: KeyboardEvent): void => {
  const direction = KEY_STEPS[event.key]
  if (props.images.length < 2 || direction === undefined) return
  step(direction)
  event.preventDefault()
}

onMounted(() => slider.init())
useScrollFrame(updateDepth)
watch(slider.targetIndex, swapNumber)
</script>

<template>
  <div
    v-if="images.length > 0"
    ref="rootRef"
    class="gallery"
    :data-slider="id"
    data-common-slider=""
    data-tone="light"
    data-snap-section=""
    role="region"
    aria-roledescription="carousel"
    aria-label="Gallery"
    @keydown="onKeydown"
  >
    <div class="stage">
      <div
        v-for="(image, index) in images"
        :key="image.src + index"
        class="slide"
        :data-slide-wrapper-idx="index"
        :aria-hidden="index !== current"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${index + 1} of ${images.length}`"
      >
        <CommonPhoto
          :image="image"
          sizes="100vw"
          :parallax="false"
          class="photo"
          :data-slide-image-wrapper-idx="index"
        />
      </div>
    </div>
    <div v-if="images.length > 1" class="ui">
      <p class="counter" aria-live="polite" aria-atomic="true">
        <span class="mask">
          <span ref="numRef" class="t-step num" data-scroll-reveal-type="script">1</span>
        </span>
        <small class="total"> / {{ images.length }}</small>
      </p>
      <UiArrows label="image" variant="primary" @prev="step(-1)" @next="step(1)" />
    </div>
  </div>
</template>

<style scoped>
.gallery{background:var(--c-white);clip-path:inset(calc(var(--k, 0)*12%) calc(var(--k, 0)*var(--seg-pad)) calc(var(--k, 0)*12%) calc(var(--k, 0)*var(--seg-pad)));position:relative}
@media (min-width:1024px){.gallery{height:calc(var(--svh)*100);min-height:32.5rem}}
@media (max-width:1023px){.gallery{clip-path:inset(0 calc(var(--k, 0)*var(--seg-pad)) 0 calc(var(--k, 0)*var(--seg-pad)))}}
.stage{background:var(--c-navy);height:auto;isolation:isolate;overflow:hidden;position:absolute;touch-action:pan-y}
@media (min-width:1024px){.stage{inset:0}}
@media (max-width:1023px){.stage{height:66.6666666667vw;position:relative}}
.slide{inset:0;position:absolute}
.photo{height:100%;width:100%}
.ui{align-items:flex-end;background:none;display:flex;height:auto;justify-content:space-between;padding:2.5rem var(--seg-pad) 2.5rem var(--seg-pad);position:absolute;z-index:1;--line:var(--c-w10);--control-line:var(--c-w20)}
@media (min-width:1024px){.ui{bottom:0;left:0;right:0;--fg:var(--c-white);--muted:var(--c-w80);--btn-bg:var(--c-white);--btn-fg:var(--c-navy);color:var(--fg)}}
@media (max-width:1023px){.ui{--line:var(--c-n10);--control-line:var(--c-n20);align-items:center;background:var(--c-white);height:5.5rem;padding:0 var(--seg-pad);position:relative}}
.counter{align-items:baseline;align-self:center;display:inline-flex;font-size:var(--t-step);gap:.12em;line-height:1;translate:0 -.12em}
.mask{margin-inline:-.1em;padding-inline:.1em}
.mask,.num{display:inline-block}
.num{font-variant-numeric:tabular-nums}
@supports (text-box:trim-both cap alphabetic){.mask,.num{text-box:trim-both cap alphabetic}}
.total{color:var(--muted);font:400 var(--t-label)/1 var(--font-display);letter-spacing:.4em}
@media (min-width:1024px){.ui:before{background:linear-gradient(180deg,transparent,#000);bottom:0;content:"";height:13.5rem;left:0;opacity:.4;pointer-events:none;position:absolute;right:0;z-index:-1}}

</style>
