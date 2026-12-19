<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import type { FaqGuideItem } from '#shared/types/pages'

interface Props {
  guide: { title: string, items: FaqGuideItem[] }
}

const props = defineProps<Props>()

const MOBILE_QUERY = '(max-width: 1023px)'

const row = useTemplateRef<HTMLUListElement>('row')
useRail(row, { media: MOBILE_QUERY })
</script>

<template>
  <section id="guide" data-tone="light" class="section">
    <div class="seg-pad">
      <h2 class="t-label head" data-scroll-reveal-type="h">{{ props.guide.title }}</h2>
    </div>
    <ul ref="row" class="row">
      <li v-for="item in props.guide.items" :key="item.title" class="cell">
        <NuxtLink :to="item.href" class="link" data-btn-trigger>
          <span class="t-label label" data-scroll-reveal-type="p">{{ item.label }}</span>
          <span class="t-h4" data-scroll-reveal-type="h">{{ item.title }}</span>
          <span class="t-p text" data-scroll-reveal-type="p">{{ item.text }}</span>
          <ButtonDefault icon size="sm" class="plus" aria-hidden="true"><Plus /></ButtonDefault>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-top:4rem}
@media (max-width:1023px){.section{padding-top:3.2rem}}
.head{color:var(--muted);margin-bottom:1.5rem}
.row{border-block:1px solid var(--line);display:flex;margin-left:0;overflow:hidden;touch-action:pan-y}
@media (min-width:1024px){.row{display:grid;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;overflow:visible}}
.cell{flex:1 1 0;width:auto}
@media (max-width:1023px){.cell{flex:none;width:75%}}
.cell+.cell{border-left:1px solid var(--line)}
@media (min-width:1024px){.cell+.cell .link{padding-left:calc(var(--seg-pad) - 1px)}}
.link{display:grid;gap:.75rem;grid-template-rows:auto auto 1fr auto;height:100%;min-height:20rem;padding:var(--seg-pad);transition:background-color var(--dur-s) var(--custom-ease-out)}
@media (max-width:1023px){.link{min-height:17.5rem;padding:1.5rem var(--seg-pad)}}
@media (min-width:1024px)and (hover:hover){.link:hover{background:var(--c-row-hover)}}
.link:focus-visible{outline:1px solid var(--fg);outline-offset:-2px}
.label,.text{color:var(--muted)}
@media (min-width:1024px){.text{max-width:32ch}}
.plus{justify-self:end;width:auto}
</style>
