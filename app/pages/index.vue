<script setup lang="ts">
import type { HomePage, IntroIndexItem, WhyChooseUsPage } from '#shared/types/pages'

interface NewsRailHandle {
  rail: boolean
  next: () => void
  prev: () => void
}

const SECTIONS: IntroIndexItem[] = [
  { id: 'about', label: 'Who we are' },
  { id: 'projects', label: 'Projects' },
  { id: 'categories', label: 'Collections' },
  { id: 'markets', label: 'Markets' },
  { id: 'why', label: 'Why choose us' },
  { id: 'news', label: 'News' },
]
const SCHEMA_CONTEXT = 'https://schema.org'
const AREAS_SERVED = ['Miami', 'Palm Beach', 'Dubai'] as const

const newsRail = useTemplateRef<NewsRailHandle>('newsRail')
const page = await useContent<HomePage>('/api/pages/home')
const why = await useContent<WhyChooseUsPage>('/api/pages/why-choose-us')
const site = useSite()

usePageSeo({ title: `${site.name} · Preconstruction condo concierge`, description: page.value.hero.text })
useJsonLd({
  '@context': SCHEMA_CONTEXT,
  '@type': 'RealEstateAgent',
  name: site.name,
  description: page.value.hero.text,
  telephone: site.contacts.phone,
  email: site.contacts.email,
  areaServed: AREAS_SERVED,
})
</script>

<template>
  <CommonPageShell :sections="SECTIONS" :header-cta="page.cta.button">
    <SectionPageHero :block="page.hero" next="about" />
    <PageHomeStory id="about" :block="page.story" />
    <PageHomeProjectSlides v-if="page.cards.length > 0" :cards="page.cards" />
    <PageHomeCategories
      v-if="page.categories && page.collections.length > 0"
      id="categories"
      :block="page.categories"
      :collections="page.collections"
    />
    <SectionMarketsMap id="markets" :block="page.markets" />
    <SectionTimedTabs id="why" :block="why.reasons" />
    <PageHomeSection v-if="page.articles.length > 0" id="news" :title="page.news.title" :more="page.news.more" tone="mist">
      <template #actions>
        <UiArrows v-if="newsRail?.rail" label="article" @prev="newsRail?.prev()" @next="newsRail?.next()" />
      </template>
      <PageHomeNewsRail ref="newsRail" :items="page.articles" />
    </PageHomeSection>
    <SectionCtaBand :cta="page.cta" />
  </CommonPageShell>
</template>
