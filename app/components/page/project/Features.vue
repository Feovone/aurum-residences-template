<script setup lang="ts">
import type { FeatureBlock } from '#shared/types/project'

type Tone = 'light' | 'dark'

const props = withDefaults(defineProps<{ block: FeatureBlock, id: string, tone?: Tone }>(), { tone: 'light' })

const compact = computed(() => !props.block.items.some((item) => item.text))
</script>

<template>
  <section :id="id" :data-tone="tone" class="section" :class="{ dark: tone === 'dark' }">
    <div class="seg-pad">
      <UiSectionMeta />
      <div class="grid top">
        <div class="head">
          <UiTitle :script="block.title.script" :text="block.title.text" />
          <p class="t-p text" data-scroll-reveal-type="p">{{ block.text }}</p>
        </div>
        <div v-if="block.figure" class="figure">
          <span class="value" data-scroll-reveal-type="p">{{ block.figure.value }}</span>
          <span class="t-label fig-label" data-scroll-reveal-type="p">{{ block.figure.label }}</span>
        </div>
      </div>
    </div>
    <ul class="items" :class="{ compact }">
      <li v-for="item in block.items" :key="item.title" class="item">
        <h3 class="t-h4" data-scroll-reveal-type="h">{{ item.title }}</h3>
        <p v-if="item.text" class="t-p item-text" data-scroll-reveal-type="p">{{ item.text }}</p>
      </li>
    </ul>
    <div v-if="block.note" class="seg-pad">
      <p class="t-legal note" data-scroll-reveal-type="p">{{ block.note }}</p>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec)}
.dark{background:var(--g-navy)}
.top{padding-block:var(--s-head) 4rem;row-gap:2.5rem}
@media (max-width:1023px){.top{padding-block:var(--s-head) 3.2rem}}
.top > :deep(*){grid-column:1/-1}
.head{display:grid;gap:2rem}
@media (min-width:1024px){.head{grid-column:1/span 7}}
.text{max-width:44ch}
.figure{align-content:end;display:grid;gap:.5rem}
@media (min-width:1024px){.figure{grid-column:9/-1;justify-items:end;text-align:right}}
.value{color:var(--fg);font:300 6rem/1 var(--font-display);letter-spacing:.04em}
@media (max-width:1023px){.value{font:300 4.8rem/1 var(--font-display)}}
.fig-label{color:var(--muted)}
.items{border-top:1px solid var(--line);display:grid;margin-left:0}
@media (min-width:1024px){.items{grid-template-columns:repeat(3,minmax(0,1fr))}}
.item{align-content:start;border-bottom:1px solid var(--line);display:grid;gap:.75rem;padding:2.25rem var(--seg-pad) 2.5rem var(--seg-pad)}
@media (min-width:1024px){.item{border-right:1px solid var(--line)}}
@media (max-width:1023px){.item{padding:1.75rem var(--seg-pad)}}
.compact .item{padding-block:1.5rem}
@media (max-width:1023px){.compact .item{padding-block:1.25rem}}
.item-text{max-width:40ch}
.item-text,.note{color:var(--muted)}
.note{margin-top:1.5rem}
@media (min-width:1024px){.item:nth-child(3n){border-right:0}}

</style>
