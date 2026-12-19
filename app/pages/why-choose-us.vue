<script setup lang="ts">
import type { IntroIndexItem, WhyChooseUsPage } from '#shared/types/pages'

const SECTIONS: IntroIndexItem[] = [
  { id: 'reasons', label: 'Four reasons' },
  { id: 'challenge', label: 'Buying alone' },
  { id: 'compare', label: 'Compare' },
]

const page = await useContent<WhyChooseUsPage>('/api/pages/why-choose-us')
const site = useSite()

usePageSeo({ title: `Why choose us · ${site.name}`, description: page.value.hero.text })
</script>

<template>
  <CommonPageShell :sections="SECTIONS" :header-cta="page.cta.button">
    <SectionPageHero :block="page.hero" next="reasons" />
    <SectionTimedTabs id="reasons" :block="page.reasons" />
    <SectionRows id="challenge" :block="page.challenge" />
    <SectionTable id="compare" :block="page.compare" />
    <SectionCtaBand :cta="page.cta" />
  </CommonPageShell>
</template>
