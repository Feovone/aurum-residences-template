<script setup lang="ts">
import type { SplitBlock } from '#shared/types/pages'

interface Props {
  block: SplitBlock
  id?: string
  flip?: boolean
}

const props = withDefaults(defineProps<Props>(), { id: undefined, flip: false })

const IMAGE_SIZES = '(min-width: 1024px) 50vw, 100vw'
</script>

<template>
  <section :id="props.id" data-tone="light" data-snap-section :class="['section', { flip: props.flip }]">
    <div :class="['txt', { solo: props.block.rows.length === 0 }]">
      <div class="head">
        <UiSectionMeta />
        <h2 class="t-h3 title" data-scroll-reveal-type="h">
          <span class="t-script">{{ props.block.title.script }}</span> {{ props.block.title.text }}
        </h2>
        <p class="t-p lead" data-scroll-reveal-type="p">{{ props.block.text }}</p>
        <ButtonAction v-if="props.block.more" data-scroll-reveal-type="ctn" :href="props.block.more.href" class="more">
          {{ props.block.more.label }}
        </ButtonAction>
      </div>
      <div v-if="props.block.rows.length > 0" class="rows">
        <div v-for="row in props.block.rows" :key="row.title" class="row">
          <h3 class="t-label row-title" data-scroll-reveal-type="h">{{ row.title }}</h3>
          <p class="t-p row-text" data-scroll-reveal-type="p">{{ row.text }}</p>
        </div>
      </div>
    </div>
    <CommonPhoto :image="props.block.image" class="img" :sizes="IMAGE_SIZES" />
  </section>
</template>

<style scoped>
.section{display:grid}
@media (min-width:1024px){.section{grid-template-columns:repeat(2,minmax(0,1fr));min-height:calc(var(--svh)*100)}}
.txt{background:var(--c-white);grid-template-rows:auto 1fr}
.head,.txt{display:grid}
.head{align-content:start;gap:var(--s-lab);padding:0 var(--seg-pad) var(--s-sec)}
@media (max-width:1023px){.head{gap:var(--s-lab);padding:0 var(--seg-pad) 3.5rem}}
.title{margin-top:calc(var(--s-lab)*8/3);max-width:20ch}
@media (min-width:1024px){.head{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(6,minmax(0,1fr))}}
@media (min-width:1024px){.head > :deep(*){grid-column:1/-1}}
@media (min-width:1024px){.head>.lead{grid-column:1/span 4}}
@media (max-width:1023px){.lead{max-width:44ch}}
.more{justify-self:start;margin-top:1rem}
.rows{display:grid}
@media (min-width:1024px){.rows{align-content:end}}
.row{align-content:start;border-top:0;display:grid;gap:.75rem;padding:2.5rem var(--seg-pad)}
@media (min-width:1024px){.row{background:linear-gradient(var(--line),var(--line)) 100% 0/100% 1px no-repeat;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(6,minmax(0,1fr));row-gap:0}}
@media (max-width:1023px){.row{border-top:1px solid var(--line);padding:2rem var(--seg-pad)}}
.row-title{color:var(--fg)}
@media (min-width:1024px){.row-title{grid-column:span 2}}
.img{min-height:calc(var(--svh)*100)}
@media (min-width:1024px){.img{height:100%}}
@media (max-width:1023px){.img{min-height:calc(var(--svh)*70)}}
@media (min-width:1024px){.row-text{grid-column:span 4}}
@media (min-width:1024px){.txt.solo{align-content:center;grid-template-rows:none}}
@media (min-width:1024px){.solo .head{padding-block:var(--s-sec)}}
@media (min-width:1024px){.solo .head>.section-meta{display:none}}
@media (min-width:1024px){.solo .title{margin-top:0}}
@media (min-width:1024px){.flip .img{order:-1}}
@media (min-width:1024px){.flip .row{background-size:100% 1px}}
</style>
