<script setup lang="ts">
import type { Article } from '#shared/types/common'
import type { NewsCategory } from '#shared/types/news'

interface Props {
  articles: Article[]
  categories: NewsCategory[]
  cat: string
}

const props = defineProps<Props>()

const filtered = computed<Article[]>(() => filterArticles(props.articles, props.cat))
const featured = computed<Article | undefined>(() => filtered.value[0])
const rest = computed(() => toArticleEntries(filtered.value.slice(1), props.categories))

const root = useTemplateRef<HTMLElement>('root')
const { refresh } = useRefreshReveals(root)

watch(() => props.cat, () => nextTick(() => refresh()))
</script>

<template>
  <section id="articles" ref="root" data-tone="light" class="section">
    <div class="layout">
      <div class="list" aria-live="polite">
        <CardArticle
          v-if="featured"
          :key="featured.slug"
          as="div"
          :article="featured"
          :category="categoryLabel(categories, featured.category)"
          featured
        />
        <SectionArticleCells v-if="rest.length > 0" :key="cat" bleed="none" :per-row="4" :items="rest" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec)}
.layout{display:flex;flex-direction:column}
.list{display:grid;gap:6rem;padding-top:var(--seg-pad)}
@media (max-width:1023px){.list{gap:4.8rem;padding-top:3.2rem}}
</style>
