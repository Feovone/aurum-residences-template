<script setup lang="ts">
import type { Article } from '#shared/types/common'

interface Props {
  article: Article
  category: string
  index?: number
  featured?: boolean
  as?: string
}

const FEATURED_SIZES = '(min-width: 1024px) 60vw, 100vw'
const DEFAULT_SIZES = '(min-width: 1024px) 33vw, 100vw'

const props = withDefaults(defineProps<Props>(), { index: 0, featured: false, as: 'li' })
const sizes = computed<string>(() => (props.featured ? FEATURED_SIZES : DEFAULT_SIZES))
</script>

<template>
  <component :is="as" :class="{ featured }">
    <NuxtLink :to="`/news/${article.slug}`" class="link hover-card-df">
      <CommonPhoto :image="article.image" :sizes="sizes" hover :parallax="false" :priority="featured" class="photo" />
      <div class="txt">
        <p class="t-label meta" data-scroll-reveal-type="p">
          {{ category }} · <time :datetime="article.date">{{ formatDate(article.date) }}</time>
        </p>
        <component :is="featured ? 'h2' : 'h3'" :class="[featured ? 't-h3' : 't-h4', 'title']" data-scroll-reveal-type="h">
          {{ article.title }}
        </component>
        <p class="t-p text" data-scroll-reveal-type="p">{{ article.standfirst }}</p>
      </div>
    </NuxtLink>
  </component>
</template>

<style scoped>
.link{align-content:start;display:grid;gap:1.5rem}
.photo{aspect-ratio:3/2}
.txt{align-content:start;display:grid;gap:.75rem}
.meta,.text{color:var(--muted)}
.text{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;max-width:48ch;overflow:hidden}
.title{transition:color var(--dur-s) var(--custom-ease-out)}
@media (min-width:1024px)and (hover:hover){.link:hover .title{color:var(--muted)}}
.link:focus-visible{outline:1px solid var(--fg);outline-offset:.375rem}
.featured .link{padding-inline:var(--seg-pad)}
@media (min-width:1024px){.featured .link{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(12,minmax(0,1fr))}}
@media (min-width:1024px){.featured .photo{grid-column:1/span 6}}
@media (min-width:1024px){.featured .txt{align-self:center;gap:1.25rem;grid-column:7/span 5}}
</style>
