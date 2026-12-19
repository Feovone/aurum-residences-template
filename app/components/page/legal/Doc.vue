<script setup lang="ts">
import type { LegalPage } from '#shared/types/pages'

interface Props {
  page: LegalPage
}

const props = defineProps<Props>()

const BLOCK_TYPE = { heading: 'h', paragraph: 'p' } as const
</script>

<template>
  <article id="overview" data-tone="light" class="doc">
    <header class="head">
      <h1 class="t-h2" data-scroll-reveal-type="h">{{ props.page.title }}</h1>
      <p class="t-metadata updated" data-scroll-reveal-type="p">
        Last updated: <time :datetime="props.page.updated">{{ formatDate(props.page.updated) }}</time>
      </p>
    </header>
    <div class="body" data-scroll-reveal-type="rise">
      <template v-for="(block, index) in props.page.body" :key="index">
        <h2 v-if="block.type === BLOCK_TYPE.heading" class="t-h4 h">{{ block.text }}</h2>
        <p v-else-if="block.type === BLOCK_TYPE.paragraph" class="t-p">{{ block.text }}</p>
      </template>
    </div>
  </article>
</template>

<style scoped>
.doc{background:var(--c-white);padding:calc(var(--header-h) + var(--s-sec)) var(--seg-pad) var(--s-sec)}
@media (min-width:1024px){.doc{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}}
.head{border-bottom:1px solid var(--line);display:grid;gap:1.25rem;justify-items:center;margin-bottom:4rem;margin-inline:calc(var(--seg-pad)*-1);padding-bottom:4rem;padding-inline:var(--seg-pad);text-align:center}
@media (min-width:1024px){.head{grid-column:1/-1}}
@media (max-width:1023px){.head{margin-bottom:3.2rem;padding-bottom:3.2rem}}
.updated{color:var(--muted)}
.body{color:var(--fg);display:grid;gap:1.25rem;min-width:0}
@media (min-width:1024px){.body{grid-column:4/span 6}}
.h{margin-top:1.75rem}
.h:first-child{margin-top:0}
</style>
