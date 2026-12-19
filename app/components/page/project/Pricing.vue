<script setup lang="ts">
import type { ProjectPricing } from '#shared/types/project'

const props = defineProps<{ pricing: ProjectPricing }>()
const bgUrl = `url(${usePublicUrl().asset('/images/bg-white-palm-right.webp')})`
const { title, text, ctas, reserved, rows } = props.pricing
const [primary, secondary] = ctas
</script>

<template>
  <section id="pricing" data-tone="light" class="section">
    <div class="bg" data-parallax-w="" aria-hidden="true">
      <div class="bg-img" data-parallax-img="" />
    </div>
    <div class="seg-pad">
      <UiSectionMeta />
      <div class="grid top">
        <div class="head">
          <UiTitle :script="title.script" :text="title.text" />
          <p class="t-p text" data-scroll-reveal-type="p">{{ text }}</p>
          <ButtonRow data-scroll-reveal-group="ctn">
            <ButtonAction v-if="primary" data-scroll-reveal-type="ctn" variant="primary" :href="primary.href">
              {{ primary.label }}
            </ButtonAction>
            <ButtonAction v-if="secondary" data-scroll-reveal-type="ctn" :href="secondary.href">
              {{ secondary.label }}
            </ButtonAction>
          </ButtonRow>
        </div>
        <div v-if="reserved && reserved.total > 0" class="side">
          <PageProjectPricingRing :done="reserved.done" :total="reserved.total" :word="reserved.word" />
          <p class="t-p ring-text" data-scroll-reveal-type="p">{{ reserved.text }}</p>
        </div>
      </div>
    </div>
    <div v-if="rows.length > 0" class="rows">
      <div v-for="row in rows" :key="row.label" class="row">
        <div class="seg-pad grid row-in">
          <span class="t-caption label" data-scroll-reveal-type="p">{{ row.label }}</span>
          <strong class="value" data-scroll-reveal-type="p">{{ row.value }}</strong>
          <p class="t-legal note" data-scroll-reveal-type="p">{{ row.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);isolation:isolate;position:relative}
.bg[data-parallax-w]{inset:0;pointer-events:none;position:absolute;z-index:-1}
.bg-img{background:v-bind(bgUrl) 100% 0/cover no-repeat}
.top{padding-block:var(--s-head) 9rem;row-gap:3rem}
@media (max-width:1023px){.top{padding-block:var(--s-head) 6rem}}
.top > :deep(*){grid-column:1/-1}
.head{align-content:start;display:grid;gap:2rem}
@media (min-width:1024px){.head{grid-column:span 7}}
.text{max-width:44ch}
.side{align-content:start;display:grid;gap:var(--seg-gap)}
@media (min-width:1024px){.side{grid-column:10/span 3}}
.ring-text{color:var(--fg)}
.rows{position:relative}
.row:after,.rows:after{background:var(--line);content:"";height:1px;left:0;pointer-events:none;position:absolute;right:0}
.rows:after{bottom:0}
.row{background:var(--c-white);position:relative}
.row:after{top:0}
.row:before{background:var(--c-row-hover);content:"";inset:1px 0 0;opacity:0;pointer-events:none;position:absolute;transition:opacity var(--dur-s) var(--custom-ease-out)}
@media (min-width:1024px)and (hover:hover){.row:hover:before{opacity:1}}
.row-in{align-items:center;padding-block:1.5rem;position:relative;row-gap:.25rem}
@media (max-width:1023px){.row-in{padding-block:1.25rem}}
.row-in > :deep(*){grid-column:span 4}
@media (max-width:1023px){.row-in > :deep(*){grid-column:1/-1}}
.label{color:var(--muted)}
.value{font:400 1.375rem/1.1 var(--font-display);letter-spacing:.1em;text-transform:uppercase}
@media (min-width:1024px){.value{font-size:1.5rem}}
.note{color:var(--muted)}
@media (min-width:1024px){.note{text-align:right}}

</style>
