<script setup lang="ts">
import type { ScriptTitle } from '#shared/types/common'
import type { Service } from '#shared/types/services'

interface Props {
  id?: string
  title: ScriptTitle
  items: Service[]
}

const props = withDefaults(defineProps<Props>(), { id: undefined })
</script>

<template>
  <section :id="props.id" data-tone="light" class="section">
    <div class="seg-pad">
      <UiSectionMeta />
      <div class="head">
        <UiTitle :script="props.title.script" :text="props.title.text" />
      </div>
    </div>
    <ul class="rows">
      <li v-for="(item, index) in props.items" :key="item.slug" class="row">
        <NuxtLink :to="`/services/${item.slug}`" class="seg-grid link">
          <span class="t-caption label" data-scroll-reveal-type="p">{{ padTwo(index + 1) }}</span>
          <span class="t-h4 name" data-scroll-reveal-type="h">{{ item.name }}</span>
          <span class="t-p note" data-scroll-reveal-type="p">{{ item.summary }}</span>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec);position:relative}
.head{padding-block:var(--s-head) 4rem}
@media (max-width:1023px){.head{padding-block:var(--s-head) 3.2rem}}
.rows{list-style:none;margin:0;padding:0;position:relative}
.row:after,.rows:after{background:var(--line);content:"";height:1px;left:0;pointer-events:none;position:absolute;right:0}
.rows:after{bottom:0}
.row{position:relative}
.row:after{top:0}
.row:before{background:var(--c-row-hover);content:"";inset:1px 0 0;opacity:0;pointer-events:none;position:absolute;transition:opacity var(--dur-s) var(--custom-ease-out)}
.row:focus-within:before{opacity:1}
@media (min-width:1024px)and (hover:hover){.row:hover:before{opacity:1}}
.link{align-items:baseline;color:var(--fg);display:grid;padding-block:2rem;position:relative;row-gap:.5rem;text-decoration:none}
@media (max-width:1023px){.link{padding-block:1.5rem}}
.link > :deep(*){grid-column:span 4}
@media (max-width:1023px){.link > :deep(*){grid-column:1/-1}}
.label,.note{color:var(--muted)}
.note{max-width:52ch}
</style>
