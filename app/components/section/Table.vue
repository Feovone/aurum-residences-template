<script setup lang="ts">
import type { TableBlock } from '#shared/types/pages'

interface Props {
  block: TableBlock
  id?: string
}

const props = withDefaults(defineProps<Props>(), { id: undefined })

const FIRST_COLUMN = 0
const EMPTY_HEAD_LABEL = 'Topic'
</script>

<template>
  <section :id="props.id" data-tone="light" class="section">
    <div class="seg-pad">
      <UiSectionMeta />
      <div class="head-block">
        <UiTitle :script="props.block.title.script" :text="props.block.title.text" />
        <p v-if="props.block.text" class="t-p text" data-scroll-reveal-type="p">{{ props.block.text }}</p>
      </div>
    </div>
    <div class="table-wrap">
      <table class="table" :style="{ '--n': props.block.head.length }">
        <thead>
          <tr class="tr">
            <th
              v-for="(head, index) in props.block.head"
              :key="index"
              scope="col"
              class="t-label th"
              data-scroll-reveal-type="p"
            >
              <template v-if="head">{{ head }}</template>
              <span v-else class="sr-only">{{ EMPTY_HEAD_LABEL }}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in props.block.rows" :key="row[FIRST_COLUMN]" class="tr">
            <template v-for="(cell, column) in row" :key="column">
              <th v-if="column === FIRST_COLUMN" scope="row" class="t-h4 first" data-scroll-reveal-type="h">{{ cell }}</th>
              <td v-else class="t-p td" data-scroll-reveal-type="p" :data-head="props.block.head[column]">{{ cell }}</td>
            </template>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec)}
.head-block{display:grid;gap:2rem;padding-top:var(--s-head)}
.text{max-width:44ch}
.table-wrap{margin-top:5rem}
@media (max-width:1023px){.table-wrap{margin-top:4rem}}
.table{border-collapse:collapse;width:100%}
.table thead{clip-path:none;height:auto;overflow:visible;position:static;width:auto}
@media (max-width:1023px){.table thead{clip-path:inset(50%);height:1px;overflow:hidden;position:absolute;width:1px}}
.tr{border-top:1px solid var(--line);display:grid;gap:.75rem;padding:1.75rem var(--seg-pad)}
@media (min-width:1024px){.tr{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(var(--n),minmax(0,1fr));transition:background-color var(--dur-s) var(--custom-ease-out)}}
@media (max-width:1023px){.tr{padding:1.5rem var(--seg-pad)}}
tbody .tr:last-child{border-bottom:1px solid var(--line)}
.tr > :deep(*){padding:1px}
.first{font-weight:inherit;text-align:left}
.td{color:var(--fg);display:block;gap:.25rem}
@media (max-width:1023px){.td{display:grid}}
.td:before{color:var(--muted);content:none;font:500 var(--t-label)/1.2 var(--font-display);letter-spacing:.3em;text-transform:uppercase}
@media (max-width:1023px){.td:before{content:attr(data-head)}}
@media (min-width:1024px){tbody .tr:hover{background:var(--c-row-hover)}}
@media (min-width:1024px){.th{color:var(--muted);font-weight:500;text-align:left}}
</style>
