<script setup lang="ts">
import type { ImageCell } from '#shared/types/pages'
import type { ScriptTitle } from '#shared/types/common'

interface TimedTabsBlock {
  title: ScriptTitle
  items: ImageCell[]
}

interface Props {
  block: TimedTabsBlock
  id: string
}

const props = defineProps<Props>()

const DESKTOP_QUERY = '(min-width: 1024px)'
const VISIBILITY_THRESHOLD = 0.5
const IMAGE_SIZES = '(min-width: 1024px) 50vw, 100vw'
const BAR_RUNNING = 'on'
const BAR_PAUSED = 'paused'

const root = ref<HTMLElement | null>(null)
const inView = ref(false)
const sliderId = useId()
const sliderSelector = `[data-slider="${sliderId}"]`
const slider = useSlider({
  wrapper: sliderSelector,
  loop: true,
  showByTrigger: { trigger: sliderSelector, start: 'top bottom' },
})
const active = slider.targetIndex
const observer = shallowRef<IntersectionObserver | null>(null)

const goTo = (index: number): void => {
  slider.goTo(index)
}

const goNext = (): void => goTo((active.value + 1) % props.block.items.length)

const barState = (index: number): string | undefined => {
  if (index !== active.value) return undefined
  return inView.value ? BAR_RUNNING : BAR_PAUSED
}

onMounted(() => {
  if (window.matchMedia(DESKTOP_QUERY).matches) slider.init()
  if (!root.value || !('IntersectionObserver' in window)) return
  observer.value = new IntersectionObserver(
    ([entry]) => { inView.value = entry?.isIntersecting ?? false },
    { threshold: VISIBILITY_THRESHOLD },
  )
  observer.value.observe(root.value)
})

onBeforeUnmount(() => observer.value?.disconnect())
</script>

<template>
  <section
    :id="props.id"
    ref="root"
    data-tone="dark"
    data-snap-section
    class="section"
    :data-slider="sliderId"
    data-common-slider
  >
    <div class="text">
      <UiSectionMeta />
      <UiTitle :script="props.block.title.script" :text="props.block.title.text" class="title" />
      <div class="items">
        <div
          v-for="(item, index) in props.block.items"
          :id="`${props.id}-panel-${index}`"
          :key="item.title"
          role="tabpanel"
          :aria-labelledby="`${props.id}-tab-${index}`"
          class="item"
          :data-slide-wrapper-idx="index"
          :aria-hidden="index !== active"
        >
          <h3 class="t-h3 name" :data-slide-title-idx="index">{{ item.title }}</h3>
          <p class="t-p body" :data-slide-description-idx="index">{{ item.text }}</p>
          <div class="photo">
            <CommonPhoto :image="item.image" :sizes="IMAGE_SIZES" :parallax="false" :data-slide-image-wrapper-idx="index" />
          </div>
        </div>
      </div>
      <div role="tablist" :aria-label="props.block.title.text" class="tabs">
        <button
          v-for="(item, index) in props.block.items"
          :id="`${props.id}-tab-${index}`"
          :key="item.title"
          type="button"
          role="tab"
          :aria-selected="index === active"
          :aria-controls="`${props.id}-panel-${index}`"
          class="tab"
          data-haptic="medium"
          @click="goTo(index)"
        >
          <span class="t-label num" data-scroll-reveal-type="link">{{ padTwo(index + 1) }}</span>
          <span class="t-caption cap" data-scroll-reveal-type="link">{{ item.title }}</span>
          <span class="bar" :data-run="barState(index)" aria-hidden="true" @animationend="goNext" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--pinstripe),var(--g-navy);isolation:isolate;padding-bottom:0;position:relative}
@media (min-width:1024px){.section{min-height:calc(var(--svh)*100)}}
@media (max-width:1023px){.section{padding-bottom:var(--s-sec)}}
.text{padding-inline:var(--seg-pad)}
@media (min-width:1024px){.text{display:flex;flex-direction:column;min-height:calc(var(--svh)*100);width:50%}}
.title{padding-top:var(--s-head)}
.items{display:grid;gap:0;margin-top:0}
@media (min-width:1024px){.items{align-items:end;flex:1;grid-template:1fr/1fr;padding-bottom:4rem}}
@media (max-width:1023px){.items{gap:3.5rem;margin-top:4rem}}
.item{display:grid;gap:1.5rem}
@media (min-width:1024px){.item{align-content:end;grid-area:1/1}}
@media (max-width:1023px){.item{gap:1rem}}
.body,.name{order:1}
@media (max-width:1023px){.body,.item,.item :deep([data-slide-image-wrapper-idx]),.name{opacity:1;visibility:visible}}
.body{color:var(--muted);max-width:44ch}
.photo{aspect-ratio:auto;min-height:0;min-width:0;order:0;overflow:hidden}
@media (min-width:1024px){.photo{bottom:0;position:absolute;right:0;top:0;width:50%}}
@media (max-width:1023px){.photo{aspect-ratio:4/3}}
.photo > :deep(*){height:100%;width:100%}
.tabs{display:grid}
@media (min-width:1024px){.tabs{grid-template-columns:repeat(4,minmax(0,1fr));padding-bottom:3.5rem;position:relative}}
@media (max-width:1023px){.tabs{display:none}}
@media (min-width:1024px){.tabs:before{background:var(--line);content:"";height:1px;left:calc(var(--seg-pad)*-1);pointer-events:none;position:absolute;right:calc(var(--seg-pad)*-1);top:0}}
@media (min-width:1024px){.tab{align-content:start;color:var(--faint);display:grid;gap:.5rem;padding-top:1.25rem;position:relative;text-align:left;transition:color var(--dur-s) var(--custom-ease-out)}}
@media (min-width:1024px){.tab:hover,.tab[aria-selected=true]{color:var(--fg)}}
@media (min-width:1024px){.tab:focus-visible{outline:1px solid var(--fg);outline-offset:.25rem}}
@media (min-width:1024px){.num{color:inherit}}
@media (min-width:1024px){.cap,.num{padding-right:1.5rem}}
@media (min-width:1024px){.bar{background:var(--fg);height:1px;left:0;position:absolute;right:0;top:0;transform:scaleX(0);transform-origin:left center;z-index:1}}
@media (min-width:1024px){.bar[data-run]{animation:tab-fill 7s linear both}}
@media (min-width:1024px)and (prefers-reduced-motion:reduce){.bar[data-run]{animation:none;transform:scaleX(1)}}
@media (min-width:1024px){.bar[data-run=paused]{animation-play-state:paused}}
@keyframes tab-fill{to{transform:scaleX(1)}}
</style>
