<script setup lang="ts">
import type { AboutPage, IntroIndexItem } from '#shared/types/pages'

const SECTIONS: IntroIndexItem[] = [
  { id: 'founder', label: 'Founder' },
  { id: 'what', label: 'Service' },
  { id: 'markets', label: 'Markets' },
  { id: 'headed', label: "Where we're headed" },
]

const page = await useContent<AboutPage>('/api/pages/about')
const site = useSite()

usePageSeo({ title: `About · ${site.name}`, description: page.value.intro.text })
</script>

<template>
  <CommonPageShell :sections="SECTIONS" :header-cta="page.cta.button">
    <SectionPageIntro :title="page.intro.title" :text="page.intro.text" :index="SECTIONS" center />
    <SectionLetter id="founder" :block="page.founder" />
    <SectionSplit id="what" :block="page.whatWeDo" />
    <SectionMarketsMap id="markets" :block="page.markets" />
    <SectionScrollSteps id="headed" :block="page.headed" tone="light" />
    <SectionCtaBand :cta="page.cta" />
  </CommonPageShell>
</template>
