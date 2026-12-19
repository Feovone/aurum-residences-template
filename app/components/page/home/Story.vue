<script setup lang="ts">
import type { HomePage } from '#shared/types/pages'

interface Props {
  block: HomePage['story']
  id?: string
}

const props = withDefaults(defineProps<Props>(), { id: undefined })

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V'] as const
const BACK_SIZES = '(min-width: 1024px) 30vw, 70vw'
const FRONT_SIZES = '(min-width: 1024px) 22vw, 50vw'
const TALL_SIZES = '(min-width: 1024px) 45vw, 100vw'

const statement = computed(() => props.block.statement)
const quote = computed(() => props.block.quote)
const points = computed(() => props.block.points)
</script>

<template>
  <section :id="props.id" data-tone="light" class="section">
    <div class="row">
      <div class="panel statement">
        <div class="copy">
          <UiTitle as="h2" :script="statement.title.script" :text="statement.title.text" />
          <p class="t-p muted" data-scroll-reveal-type="p">{{ statement.text }}</p>
          <ButtonAction data-scroll-reveal-type="ctn" :href="statement.more.href">{{ statement.more.label }}</ButtonAction>
        </div>
        <div class="pair">
          <CommonPhoto v-if="statement.images[0]" reveal :image="statement.images[0]" :sizes="BACK_SIZES" class="back" />
          <CommonPhoto v-if="statement.images[1]" reveal :image="statement.images[1]" :sizes="FRONT_SIZES" class="front" />
        </div>
      </div>
      <figure class="panel quote">
        <span class="t-script mark" aria-hidden="true" data-scroll-reveal-type="script">//</span>
        <blockquote class="t-h3 quote-text" data-scroll-reveal-type="p">{{ quote.text }}</blockquote>
        <figcaption class="who">
          <span class="t-h4" data-scroll-reveal-type="p">{{ quote.name }}</span>
          <span class="t-label muted" data-scroll-reveal-type="p">{{ quote.role }}</span>
        </figcaption>
      </figure>
      <div class="panel points">
        <ol class="list">
          <li v-for="(point, index) in points.items" :key="point.title" class="point">
            <span class="t-label muted num" data-scroll-reveal-type="p">{{ ROMAN_NUMERALS[index] }}</span>
            <span class="t-h4 name" data-scroll-reveal-type="h">{{ point.title }}</span>
            <span class="t-p muted text" data-scroll-reveal-type="p">{{ point.text }}</span>
          </li>
        </ol>
        <CommonPhoto reveal :image="points.image" :sizes="TALL_SIZES" class="tall" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white)}
.row{display:grid}
.panel{border-top:1px solid var(--line);padding:var(--s-sec) var(--seg-pad)}
@media (min-width:1024px){.panel{--pt:var(--s-sec);--pb:var(--s-sec);padding-block:var(--pt) var(--pb)}}
.panel:first-child{border-top:0}
.muted{color:var(--muted)}
.copy{display:grid;gap:var(--s-lab);justify-items:start;max-width:40em}
@media (min-width:1024px){.copy{grid-column:1/6}}
.copy p{max-width:44ch}
.pair{margin-top:0;position:relative}
@media (min-width:1024px){.pair{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);display:grid;grid-column:7/-1;grid-template-columns:repeat(6,minmax(0,1fr))}}
@media (max-width:1023px){.pair{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:3.2rem}}
.back{aspect-ratio:3/4}
@media (min-width:1024px){.back{grid-column:1/span 4;grid-row:1;margin-bottom:40%}}
@media (max-width:1023px){.back{grid-column:1/span 3;grid-row:1;margin-bottom:40%}}
.front{aspect-ratio:3/4}
@media (min-width:1024px){.front{align-self:end;grid-column:4/span 3;grid-row:1;position:relative;z-index:1}}
@media (max-width:1023px){.front{align-self:end;grid-column:3/span 2;grid-row:1;position:relative;z-index:1}}
.quote{align-content:center;display:grid;gap:2rem;justify-items:center;padding-block:calc(var(--s-sec)*1.5);text-align:center}
@media (min-width:1024px){.quote{--pt:calc(var(--s-sec)*1.5);--pb:calc(var(--s-sec)*1.5)}}
.mark{line-height:1}
.quote-text{max-width:24em;text-wrap:balance}
.who{gap:.5rem}
.list,.who{display:grid}
.list{border-bottom:1px solid var(--line)}
@media (min-width:1024px){.list{align-self:start;grid-column:1/8;grid-row:1;margin-top:calc(var(--pt)*-1)}}
.list{margin-inline:calc(var(--seg-pad)*-1)}
.point{border-top:1px solid var(--line);display:grid;gap:.5rem;padding-block:1.5rem;padding-inline:var(--seg-pad)}
@media (min-width:1024px){.point{align-items:baseline;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(7,minmax(0,1fr))}}
@media (min-width:1024px){.point:first-child{border-top:0}}
@media (min-width:1024px){.point .name{grid-column:2/span 3}}
@media (min-width:1024px){.point .text{grid-column:5/span 3}}
.tall{aspect-ratio:3/4;margin-top:0}
@media (min-width:1024px){.tall{align-self:start;aspect-ratio:4/3;grid-column:8/-1;grid-row:1;margin-block:calc(var(--seg-pad) - var(--pt)) calc(var(--seg-pad) - var(--pb))}}
@media (max-width:1023px){.tall{aspect-ratio:4/5;margin-top:2.5rem}}
@media (min-width:1024px){.points,.statement{align-items:center;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}}
@media (min-width:1024px){.points:before{align-self:stretch;background:var(--line);content:"";grid-column:8;grid-row:1;margin-left:calc(var(--seg-pad)*-1);margin-block:calc(var(--pt)*-1) calc(var(--pb)*-1);width:1px}}
</style>
