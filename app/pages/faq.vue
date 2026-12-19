<script setup lang="ts">
import type { FaqPage } from '#shared/types/pages'

const SCHEMA_CONTEXT = 'https://schema.org'

const page = await useContent<FaqPage>('/api/pages/faq')
const site = useSite()

usePageSeo({ title: `FAQ · ${site.name}`, description: page.value.intro.text })
useJsonLd({
  '@context': SCHEMA_CONTEXT,
  '@type': 'FAQPage',
  mainEntity: page.value.groups.flatMap((group) => group.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  }))),
})
</script>

<template>
  <CommonPageShell :header-cta="page.cta.button">
    <SectionPageIntro :title="page.intro.title" :text="page.intro.text" center />
    <PageFaqGuideCards :guide="page.guide" />
    <SectionFaq id="questions" :groups="page.groups" nav />
    <SectionCtaBand :cta="page.cta" />
  </CommonPageShell>
</template>
