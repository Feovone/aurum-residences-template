<script setup lang="ts">
import type { HowItWorksPage, IntroIndexItem } from '#shared/types/pages'

const SECTIONS: IntroIndexItem[] = [
  { id: 'process', label: 'The process' },
  { id: 'steps', label: 'Step by step' },
  { id: 'buyers', label: 'Three buyers' },
  { id: 'deposits', label: 'Deposits' },
  { id: 'faq', label: 'Questions' },
]

const page = await useContent<HowItWorksPage>('/api/pages/how-it-works')
const site = useSite()

usePageSeo({ title: `How it works · ${site.name}`, description: page.value.intro.text })

const processBlock = computed(() => ({ ...page.value.process, title: page.value.intro.title, text: page.value.intro.text }))
const faqGroups = computed(() => [{ name: '', items: page.value.faq.items }])
</script>

<template>
  <CommonPageShell :sections="SECTIONS" :header-cta="page.cta.button">
    <SectionScrollSteps id="process" first :block="processBlock" :meta="page.intro.meta" />
    <SectionRows id="steps" :block="page.steps" />
    <SectionTable id="buyers" :block="page.buyers" />
    <SectionSplit id="deposits" :block="page.deposits" flip />
    <SectionFaq id="faq" :title="page.faq.title" :groups="faqGroups" :more="page.faq.more" />
    <SectionCtaBand :cta="page.cta" />
  </CommonPageShell>
</template>
