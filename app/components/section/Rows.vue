<script setup lang="ts">
import type { RowsBlock } from '#shared/types/pages'

type Tone = 'light' | 'dark'

interface Props {
  block: RowsBlock
  id?: string
  tone?: Tone
}

const props = withDefaults(defineProps<Props>(), { id: undefined, tone: 'light' })

const DARK_TONE: Tone = 'dark'
</script>

<template>
  <section :id="props.id" :data-tone="props.tone" :class="['section', { dark: props.tone === DARK_TONE }]">
    <div class="seg-pad"><UiSectionMeta /></div>
    <div class="seg-grid top">
      <div class="head">
        <UiTitle :script="props.block.title.script" :text="props.block.title.text" />
        <p v-if="props.block.text" class="t-p text" data-scroll-reveal-type="p">{{ props.block.text }}</p>
      </div>
    </div>
    <div class="rows">
      <div v-for="row in props.block.rows" :key="row.label + row.title" class="row">
        <div class="seg-grid row-in">
          <span class="t-caption label" data-scroll-reveal-type="p">{{ row.label }}</span>
          <h3 class="t-h4" data-scroll-reveal-type="h">{{ row.title }}</h3>
          <p class="t-p note" data-scroll-reveal-type="p">{{ row.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec);position:relative}
.dark{background:var(--g-navy)}
.top{padding-block:var(--s-head) 4rem}
@media (max-width:1023px){.top{padding-block:var(--s-head) 3.2rem}}
.head{align-content:start;display:grid;gap:2rem;grid-column:1/span 7}
@media (max-width:1023px){.head{grid-column:1/-1}}
.text{max-width:44ch}
.rows{position:relative}
.row:after,.rows:after{background:var(--line);content:"";height:1px;left:0;pointer-events:none;position:absolute;right:0}
.rows:after{bottom:0}
.row{position:relative}
.row:after{top:0}
.row:before{background:var(--c-row-hover);content:"";inset:1px 0 0;opacity:0;pointer-events:none;position:absolute;transition:opacity var(--dur-s) var(--custom-ease-out)}
.dark .row:before{background:#ffffff0f}
@media (min-width:1024px)and (hover:hover){.row:hover:before{opacity:1}}
.row-in{align-items:baseline;display:grid;padding-block:2rem;position:relative;row-gap:.5rem}
@media (max-width:1023px){.row-in{padding-block:1.5rem}}
.row-in > :deep(*){grid-column:span 4}
@media (max-width:1023px){.row-in > :deep(*){grid-column:1/-1}}
.label,.note{color:var(--muted)}
.note{max-width:52ch}
</style>
