<script setup lang="ts">
import type { ArticleEntry, LinkItem, ProjectCard } from '#shared/types/common'
import type { ArticleDetail } from '#shared/types/news'

interface Props {
  article: ArticleDetail
  category: string
  projects: ProjectCard[]
  more: ArticleEntry[]
  all: LinkItem
  url: string
}

interface NewsRailHandle {
  rail: boolean
  next: () => void
  prev: () => void
}

const BLOCK = {
  heading: 'h',
  quote: 'quote',
  image: 'image',
  gallery: 'gallery',
  video: 'video',
  facts: 'facts',
} as const

defineProps<Props>()
const moreRail = useTemplateRef<NewsRailHandle>('moreRail')
</script>

<template>
  <section id="overview" data-tone="dark" class="intro" data-snap-section="">
    <div class="intro-text">
      <p class="t-metadata meta" data-scroll-reveal-type="p">
        {{ category }} · <time :datetime="article.date">{{ formatDate(article.date) }}</time> · {{ article.readTime }}
      </p>
      <div class="intro-low">
        <h1 class="t-h2" data-scroll-reveal-type="h">{{ article.title }}</h1>
        <p class="t-p standfirst" data-scroll-reveal-type="p">{{ article.standfirst }}</p>
      </div>
    </div>
    <div class="intro-photo">
      <CommonPhoto :image="article.image" sizes="(min-width: 1024px) 50vw, 100vw" priority :parallax="false" />
    </div>
  </section>
  <article id="article" data-tone="light" class="article">
    <div class="seg-grid layout">
      <aside class="aside">
        <PageNewsShare :url="url" :title="article.title" />
      </aside>
      <div class="body">
        <template v-for="(block, index) in article.body" :key="index">
          <h2 v-if="block.type === BLOCK.heading" class="t-h3 h" data-scroll-reveal-type="h">{{ block.text }}</h2>
          <figure v-else-if="block.type === BLOCK.quote" class="quote">
            <blockquote class="t-h4" data-scroll-reveal-type="p">{{ block.text }}</blockquote>
            <figcaption v-if="block.cite" class="t-label" data-scroll-reveal-type="p">{{ block.cite }}</figcaption>
          </figure>
          <figure v-else-if="block.type === BLOCK.image && block.image" class="wide">
            <CommonPhoto reveal :image="block.image" sizes="(min-width: 1024px) 60vw, 100vw" class="image" />
            <figcaption v-if="block.caption" class="t-caption caption">{{ block.caption }}</figcaption>
          </figure>
          <div v-else-if="block.type === BLOCK.gallery && block.images" class="wide">
            <PageNewsGallery :images="block.images" />
          </div>
          <div v-else-if="block.type === BLOCK.video && block.video" class="wide">
            <VideoShowreel :video="block.video" />
          </div>
          <figure v-else-if="block.type === BLOCK.facts" class="facts">
            <dl class="fact-list">
              <div v-for="fact in block.items" :key="fact.value" class="fact">
                <dt class="t-h2 value">{{ fact.value }}</dt>
                <dd class="t-caption fact-text">{{ fact.text }}</dd>
              </div>
            </dl>
            <figcaption v-if="block.source" class="t-legal source" data-scroll-reveal-type="p"> Source: {{ block.source }}</figcaption>
          </figure>
          <p v-else class="t-p p" data-scroll-reveal-type="p">{{ block.text }}</p>
        </template>
      </div>
    </div>
  </article>
  <section v-if="projects.length > 0" id="projects" data-tone="light" class="band">
    <div class="seg-pad">
      <UiSectionMeta />
      <UiTitle as="h2" script="Projects" text="in this article" />
    </div>
    <ul class="seg-pad cards">
      <CardProject v-for="(card, index) in projects" :key="card.slug" :card="card" :index="index" />
    </ul>
  </section>
  <section v-if="more.length > 0" id="more" data-tone="light" class="band more-band">
    <div class="seg-pad">
      <UiSectionMeta />
      <div class="more-head">
        <UiTitle as="h2" script="More" text="to read" />
        <div class="more-actions" data-scroll-reveal-type="ctn">
          <ButtonAction :href="all.href">{{ all.label }}</ButtonAction>
          <UiArrows v-if="moreRail?.rail" label="article" @prev="moreRail?.prev()" @next="moreRail?.next()" />
        </div>
      </div>
    </div>
    <div class="more-list">
      <PageHomeNewsRail ref="moreRail" :items="more" />
    </div>
  </section>
</template>

<style scoped>
.intro{background:var(--pinstripe),var(--g-navy);display:grid}
@media (min-width:1024px){.intro{grid-template-columns:1fr 1fr;min-height:calc(var(--svh)*100)}}
.intro-text{display:grid;gap:2.5rem;padding:calc(var(--header-h) + 3rem) var(--seg-pad) 4rem}
@media (min-width:1024px){.intro-text{align-content:stretch;grid-template-rows:auto 1fr}}
@media (max-width:1023px){.intro-text{padding:calc(var(--header-h) + 3rem) var(--seg-pad) 3rem}}
.intro-low{display:grid;gap:var(--s-lab)}
@media (min-width:1024px){.intro-low{align-self:end}}
.meta,.standfirst{color:var(--muted)}
.standfirst{max-width:52ch}
@media (max-width:1023px){.meta{font-size:.625rem;letter-spacing:.16em}}
.intro-photo{animation:photo-in var(--dur-l) var(--custom-ease-out) .3s both;aspect-ratio:auto;min-height:0;min-width:0}
@media (max-width:1023px){.intro-photo{aspect-ratio:4/3}}
@media (prefers-reduced-motion:reduce){.intro-photo{animation:none}}
.intro-photo > :deep(*){height:100%;width:100%}
@keyframes photo-in{0%{clip-path:inset(0 0 0 100%);translate:8% 0}to{clip-path:inset(0 0 0 0);translate:0 0}}
.article{background:var(--c-white);padding-block:5rem var(--s-sec)}
@media (max-width:1023px){.article{padding-block:4rem var(--s-sec)}}
.layout{display:grid;row-gap:3rem}
.aside{order:0}
@media (min-width:1024px){.aside{grid-column:1/3}}
@media (max-width:1023px){.aside{order:2}}
.body{align-content:start;display:grid;gap:1.5rem}
@media (min-width:1024px){.body{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-column:4/-1;grid-template-columns:repeat(9,minmax(0,1fr))}}
.p{color:var(--fg)}
@media (max-width:1023px){.p{max-width:64ch}}
.h{margin-top:2rem}
.quote{border-left:2px solid var(--c-navy);display:grid;gap:.75rem;margin:1.5rem 0;padding-left:1.5rem}
.quote figcaption{color:var(--muted)}
.wide{margin-block:1.5rem}
.image{aspect-ratio:3/2}
.caption{color:var(--muted);margin-top:.75rem}
.facts{margin-block:1.5rem}
.fact-list{border-bottom:1px solid var(--line);display:grid}
@media (min-width:1024px){.fact-list{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(3,minmax(0,1fr))}}
.fact{border-top:1px solid var(--line);display:grid;gap:.5rem;padding-block:1.5rem}
.value{line-height:1}
.fact-text,.source{color:var(--muted)}
.source{margin-top:.75rem}
.band{border-top:1px solid var(--line);padding-bottom:var(--s-sec)}
.band,.more-band{background:var(--c-white)}
.more-band{border-top:0}
.more-head{align-items:flex-end;display:flex;flex-wrap:wrap;gap:1.5rem;justify-content:space-between}
.more-actions{align-items:center;display:flex;gap:.5rem}
.cards,.more-list{padding-top:4rem}
.cards{display:grid;gap:3rem var(--seg-gap);grid-template-columns:repeat(3,minmax(0,1fr))}
@media (max-width:1023px){.cards{grid-template-columns:minmax(0,1fr)}}
@media (min-width:1024px){.body > :deep(*){grid-column:1/span 6}}
@media (min-width:1024px){.body>.facts,.body>.wide{grid-column:1/span 8}}
</style>
