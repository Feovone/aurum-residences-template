<script setup lang="ts">
import type { LinkItem, ScriptTitle } from '#shared/types/common'

interface ScrollStepItem {
  title: string
  text: string
  label?: string
}

interface ScrollStepsBlock {
  title: ScriptTitle
  text?: string
  items: ScrollStepItem[]
  cta?: LinkItem
}

interface Props {
  block: ScrollStepsBlock
  id?: string
  tone?: 'dark' | 'light'
  first?: boolean
  meta?: string
  noTotal?: boolean
}

const props = withDefaults(defineProps<Props>(), { id: undefined, tone: 'dark', first: false, meta: undefined, noTotal: false })

const OBSERVER_THRESHOLD = 0.2

const count = computed(() => props.block.items.length)
const active = ref(0)
const track = ref<HTMLElement | null>(null)
const line = ref<HTMLElement | null>(null)
const dot = ref<HTMLElement | null>(null)
const texts = ref<HTMLElement[]>([])
const revealed = ref(false)
const observer = shallowRef<IntersectionObserver | null>(null)

const motionAllowed = (): boolean => isDesktop() && !prefersReducedMotion()

const stepLabel = (item: ScrollStepItem, index: number): string =>
  item.label ?? (props.noTotal ? padTwo(index + 1) : `${padTwo(index + 1)} / ${padTwo(count.value)}`)

const snapTop = (index: number): string =>
  `calc(${(index + 0.5) / count.value} * (var(--n) * 60 * var(--vh) + 40 * var(--vh) - 100 * var(--svh)))`

useScrollFrame(() => {
  if (!track.value || !line.value || !dot.value || !motionAllowed()) return
  const position = trackProgress(track.value, count.value)
  if (position === null || !placeDot(line.value, dot.value, position, count.value)) return
  fillLabels(line.value, dot.value, count.value)
  const rounded = Math.round(position)
  if (active.value !== rounded) active.value = rounded
})

const onFirstView = ([entry]: IntersectionObserverEntry[]): void => {
  if (!entry?.isIntersecting || revealed.value) return
  revealed.value = true
  observer.value?.disconnect()
  const text = texts.value[active.value]
  if (text) revealLines(text, { type: 'enter' })
}

onMounted(() => {
  if (!motionAllowed() || !line.value) return
  observer.value = new IntersectionObserver(onFirstView, { threshold: OBSERVER_THRESHOLD })
  observer.value.observe(line.value)
})

onBeforeUnmount(() => observer.value?.disconnect())

watch(active, (next, previous) => {
  if (!revealed.value || !motionAllowed()) return
  const leaving = texts.value[previous]
  const entering = texts.value[next]
  if (leaving) revealLines(leaving, { type: 'leave' })
  if (entering) revealLines(entering, { type: 'enter', delay: MOTION.durS })
})
</script>

<template>
  <section :id="props.id" :data-tone="props.tone" :class="['section', [props.tone, { first: props.first }]]">
    <div ref="track" class="track" :style="{ '--n': count + 1 }">
      <span
        v-for="(item, index) in props.block.items"
        :key="`marker-${item.title}`"
        class="snap"
        data-snap-section
        aria-hidden="true"
        :style="{ top: snapTop(index) }"
      />
      <div class="screen">
        <div class="seg-pad">
          <UiSectionMeta />
          <UiTitle
            :as="props.first ? 'h1' : 'h2'"
            :script="props.block.title.script"
            :text="props.block.title.text"
            class="title"
          />
          <p v-if="props.block.text" class="t-p lead" data-scroll-reveal-type="p">{{ props.block.text }}</p>
          <p v-if="props.meta" class="t-metadata meta" data-scroll-reveal-type="p">{{ props.meta }}</p>
        </div>
        <div class="stage">
          <span ref="dot" class="dot" aria-hidden="true" />
          <ol
            ref="line"
            :class="['cells', { 'has-cta': props.block.cta }]"
            :style="{ '--cells': count + (props.block.cta ? 1 : 0) }"
          >
            <li
              v-for="(item, index) in props.block.items"
              :key="item.title"
              :class="['cell', { last: index === count - 1 }]"
              :data-active="index === active ? '' : undefined"
            >
              <p class="t-p text"><span ref="texts" class="text-in">{{ item.text }}</span></p>
              <span class="t-label label" data-scroll-reveal-type="p">{{ stepLabel(item, index) }}</span>
              <component :is="props.first ? 'h2' : 'h3'" class="t-h4 name" data-scroll-reveal-type="h">{{ item.title }}</component>
            </li>
            <li v-if="props.block.cta" class="cell cta-cell">
              <ButtonAction data-scroll-reveal-type="ctn" :href="props.block.cta.href" variant="primary">
                {{ props.block.cta.label }}
              </ButtonAction>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{isolation:isolate;position:relative}
.dark{background:var(--pinstripe),var(--g-navy)}
.light{background:var(--c-white)}
.snap{height:calc(var(--svh)*100);left:0;pointer-events:none;position:absolute;right:0;z-index:-1}
.screen{padding-bottom:var(--s-sec)}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.screen{display:flex;flex-direction:column;min-height:calc(var(--svh)*100);padding-bottom:4.5rem;position:sticky;top:0}}
.title{padding-top:var(--s-head)}
.first .title{padding-top:calc(var(--header-h) + var(--s-head))}
.meta{margin-top:1rem}
.lead,.meta{color:var(--muted)}
.lead{margin-top:var(--s-lab);max-width:44ch}
.stage{margin-top:6rem;position:relative}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.stage{align-items:flex-end;display:flex;flex:1;margin-top:0}}
@media (max-width:1023px){.stage{margin-top:4.8rem}}
.dot{display:none}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.dot{background:var(--fg);border-radius:50%;display:block;height:.625rem;left:0;position:absolute;top:0;width:.625rem;will-change:transform}}
.cells{display:grid;gap:2.5rem;margin-inline:var(--seg-pad);padding-left:1.75rem}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.cells{border:0;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);flex:1;grid-template-columns:repeat(var(--cells),minmax(0,1fr));margin:0;padding:0 var(--seg-pad);position:relative}}
.cell{display:grid;gap:.5rem;position:relative}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.cell{align-content:end;gap:0;grid-template-rows:auto auto auto}}
.cell:not(.cta-cell):before{background:var(--fg);border-radius:50%;content:"";height:.625rem;left:-2.0938rem;position:absolute;top:.35em;width:.625rem}
.cell:not(.cta-cell,.last):after{background:var(--line);bottom:calc(-2.8125rem - .35em);content:"";left:-1.8125rem;position:absolute;top:calc(.35em + .3125rem);width:1px}
@media (max-width:1023px){.cta-cell{justify-self:center;margin-left:-1.75rem;margin-top:.5rem}}
@media (min-width:1024px){.cta-cell{display:flex;justify-content:flex-end}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.cta-cell{align-self:end;padding-bottom:2px}}
.label{color:var(--muted);order:1}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.label{margin-bottom:.75rem;padding-top:2rem;position:relative}}
.name{order:2}
.text{color:var(--muted);max-width:36ch;order:3}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.text{align-items:flex-end;color:var(--fg);display:flex;min-height:5lh;order:0;padding-bottom:2.5rem}}
.text-in{display:block;width:100%}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.text-in{opacity:0;visibility:hidden}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.track{height:calc(var(--n)*60*var(--vh) + var(--vh)*40)}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.cell:not(.cta-cell):before,.cell:not(.cta-cell,.last):after{content:none}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.label,.name{color:var(--faint);transition:color var(--dur-s) var(--custom-ease-out)}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.label:before{background:var(--line);content:"";height:1px;left:0;position:absolute;right:0;top:0}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.cell:first-child .label:after{left:calc(var(--seg-pad)*-1)}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.label:after{background:var(--fg);content:"";height:1px;left:0;position:absolute;right:0;top:0;transform:scaleX(var(--fill,0));transform-origin:left}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.cell[data-active] .label{color:var(--muted)}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.cell[data-active] .name{color:var(--fg)}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.cell:not(.cta-cell) .label{margin-right:calc(var(--seg-gap)*-1)}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.cell:first-child .label:before{left:calc(var(--seg-pad)*-1)}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.last .label:before{right:calc(var(--seg-gap) - var(--seg-pad))}}
@media (min-width:1024px)and (prefers-reduced-motion:no-preference){.has-cta .last .label:before{right:calc(-100% + var(--seg-gap) - var(--seg-pad))}}
</style>
