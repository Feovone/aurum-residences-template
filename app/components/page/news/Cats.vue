<script setup lang="ts">
import type { Article } from '#shared/types/common'
import type { NewsCategory } from '#shared/types/news'

interface Props {
  articles: Article[]
  categories: NewsCategory[]
}

const ALL_CATEGORY: NewsCategory = { id: NEWS_ALL_CATEGORY, label: 'All' }

const props = defineProps<Props>()
const model = defineModel<string>({ default: NEWS_ALL_CATEGORY })

const options = computed<NewsCategory[]>(() => [
  ALL_CATEGORY,
  ...props.categories.filter((category) => props.articles.some((article) => article.category === category.id)),
])
</script>

<template>
  <nav class="cats" aria-label="Category">
    <div class="cat-list" data-scroll-reveal-group="ctn">
      <button
        v-for="option in options"
        :key="option.id"
        type="button"
        class="t-caption cat"
        data-scroll-reveal-type="ctn"
        :data-cat="option.id"
        :aria-pressed="model === option.id"
        data-haptic="medium"
        @click="model = option.id"
      >
        {{ option.label }}
      </button>
    </div>
  </nav>
</template>

<style scoped>
.cat-list{display:flex;gap:.75rem;overflow-x:auto;padding:.75rem var(--seg-pad);scrollbar-width:none}
@media (min-width:1024px){.cat-list{padding-block:var(--seg-pad)}}
.cat:first-child{margin-left:auto}
.cat:last-child{margin-right:auto}
.cat-list::-webkit-scrollbar{display:none}
.cat{border:1px solid var(--control-line);color:var(--muted);flex:none;height:var(--s-control-sm);padding:0 .8rem 0 calc(.8rem + .1em);transition:background-color var(--dur-s) var(--custom-ease-out),color var(--dur-s) var(--custom-ease-out),border-color var(--dur-s) var(--custom-ease-out);white-space:nowrap}
@media (min-width:1024px){.cat{padding-inline:1.5rem calc(1.5rem + .1em)}}
@media (min-width:1024px)and (hover:hover){.cat:hover{border-color:var(--fg);color:var(--fg)}}
.cat[aria-pressed=true]{background:var(--btn-bg);border-color:var(--btn-bg);color:var(--btn-fg)}
.cat:focus-visible{outline:1px solid var(--fg);outline-offset:2px}
</style>
