<script setup lang="ts">
import type { DeveloperFact } from '#shared/types/project'

const props = defineProps<{ facts: DeveloperFact[], legal: string }>()

const TAIL_LETTERS = /[gjpqy]/

const id = useId()
const slider = useSlider({
  wrapper: `[data-slider="${id}"]`,
  loop: true,
  showByTrigger: { trigger: `[data-slider="${id}"]`, start: 'top bottom' },
})
const current = slider.targetIndex

const step = (direction: number): void => {
  if (props.facts.length < 2) return
  if (direction > 0) slider.next()
  else slider.prev()
}

onMounted(() => slider.init())
</script>

<template>
  <div class="dev" :data-slider="id" data-common-slider="">
    <div class="col">
      <slot name="left" />
    </div>
    <div class="frame">
      <div
        v-for="(fact, index) in facts"
        :key="`${fact.image.src}-${index}`"
        class="layer"
        :data-slide-wrapper-idx="index"
        :aria-hidden="index !== current"
      >
        <CommonPhoto
          :image="fact.image"
          :parallax="false"
          class="fill"
          sizes="(min-width: 1024px) 45vw, 100vw"
          :data-slide-image-wrapper-idx="index"
        />
      </div>
    </div>
    <div class="col right">
      <slot name="right" />
    </div>
    <div v-if="facts.length" class="fact">
      <div class="fact-text" aria-live="polite">
        <div
          v-for="(fact, index) in facts"
          :key="`${fact.figure}-${index}`"
          class="fact-slide"
          :data-slide-wrapper-idx="index"
          :aria-hidden="index !== current"
        >
          <div class="num-mask" :data-tail="TAIL_LETTERS.test(fact.figure) || undefined">
            <div class="t-num num" :data-slide-title-idx="index">
              <UiFigure :value="fact.figure" :reveal="false" />
            </div>
          </div>
          <div class="cap-mask">
            <p class="t-label cap" :data-slide-description-idx="index">{{ fact.text }}</p>
          </div>
        </div>
      </div>
      <div class="foot">
        <p class="t-legal legal" data-scroll-reveal-type="p">{{ legal }}</p>
        <IconEmblem class="emblem" />
      </div>
      <div class="ctl">
        <UiArrows v-if="facts.length > 1" label="fact" @prev="step(-1)" @next="step(1)" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.dev{align-items:start;display:grid;gap:2.5rem;grid-template-columns:repeat(12,minmax(0,1fr));margin-top:4.5rem}
@media (min-width:1024px){.dev{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap)}}
@media (max-width:1023px){.dev{grid-template-columns:minmax(0,1fr)}}
.frame{aspect-ratio:16/10;background:var(--c-navy);isolation:isolate;min-height:0;min-width:0;overflow:hidden;position:relative}
@media (min-width:1024px){.frame{grid-column:span 6}}
.layer{inset:0;position:absolute}
.fill{height:100%}
.fact{align-items:center;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);display:contents;grid-template-columns:minmax(0,1fr) auto}
@media (max-width:1023px){.fact{display:grid}}
.fact-text{display:grid;grid-column:1/span 3;grid-row:2;min-width:0}
@media (min-width:1024px){.fact-text{align-self:end}}
@media (max-width:1023px){.fact-text{grid-column:1;grid-row:1}}
.fact-slide{grid-area:1/1;min-width:0}
.num-mask{clip-path:inset(calc(var(--t-num)*-.04) -100vw calc(var(--t-num)*-.2) -1.5rem)}
.num-mask[data-tail]{clip-path:inset(calc(var(--t-num)*-.04) -100vw calc(var(--t-num)*-.34) -1.5rem)}
.cap-mask{clip-path:inset(-.625rem -100vw -.375rem -1.5rem)}
.num{height:var(--t-num);white-space:nowrap}
.cap{color:var(--fg);margin-top:calc(var(--t-num)*.24);min-height:3em}
@supports (text-box:trim-both cap alphabetic){.num{height:auto}}
@supports (text-box:trim-both cap alphabetic){.num,.num>span{text-box:trim-both cap alphabetic}}
@supports (text-box:trim-both cap alphabetic){.num>span{display:block}}
@supports (text-box:trim-both cap alphabetic){.num-mask{clip-path:inset(-.25rem -100vw calc(var(--t-num)*-.18) -1.5rem)}}
@supports (text-box:trim-both cap alphabetic){.num-mask[data-tail]{clip-path:inset(-.25rem -100vw calc(var(--t-num)*-.32) -1.5rem)}}
@supports (text-box:trim-both cap alphabetic){.cap{margin-top:calc(var(--t-num)*.25)}}
.ctl{display:flex;grid-column:10/span 3;grid-row:2;justify-content:flex-end}
@media (min-width:1024px){.ctl{align-self:end}}
@media (max-width:1023px){.ctl{grid-column:2;grid-row:1}}
.foot{display:grid;gap:2rem;grid-column:4/span 6;grid-row:2;justify-items:center;margin-top:0;text-align:center}
@media (min-width:1024px){.foot{align-self:end}}
@media (max-width:1023px){.foot{gap:1.6rem;grid-column:1/-1;grid-row:2;margin-top:4rem}}
.legal{color:var(--faint);max-width:44ch}
.emblem{width:2rem}
@media (min-width:1024px){.col{grid-column:span 3}}
@media (min-width:1024px){.right{text-align:right}}

</style>
