<script setup lang="ts">
import type { ServiceDetail } from '#shared/types/services'

const SCHEMA_CONTEXT = 'https://schema.org'
const AREAS_SERVED = ['Miami', 'Palm Beach', 'Dubai'] as const

const route = useRoute()
const slug = String(route.params.slug)
const data = await useContent<ServiceDetail>(`/api/services/${slug}`)
const site = useSite()
const { page } = usePublicUrl()
const service = computed(() => data.value.service)

usePageSeo({ title: `${service.value.name} · ${site.name}`, description: service.value.summary })
useJsonLd([
  {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Service',
    name: service.value.name,
    description: service.value.summary,
    url: page(`/services/${service.value.slug}`),
    areaServed: AREAS_SERVED,
    provider: { '@type': 'Organization', name: site.name, url: page('/') },
    dateModified: service.value.updated,
  },
  {
    '@context': SCHEMA_CONTEXT,
    '@type': 'FAQPage',
    mainEntity: service.value.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
])

const faqGroups = computed(() => [{ name: '', items: service.value.faq.items }])
const updated = computed(() => ({ label: data.value.page.updated, date: service.value.updated }))
</script>

<template>
  <CommonPageShell :header-cta="data.page.cta.button">
    <SectionPageHero :block="service.hero" next="how" />
    <SectionScrollSteps id="how" :block="service.steps" no-total />
    <SectionRows id="who" :block="service.audience" />
    <SectionFaq id="faq" wide-side rule-up :title="service.faq.title" :groups="faqGroups" />
    <PageServicesAskAi
      id="ask"
      :block="data.page.askAi"
      :service="service.name"
      :summary="service.summary"
      :updated="updated"
    />
    <PageServicesLinks id="more" :title="data.page.others" :items="data.others" />
    <SectionCtaBand :cta="data.page.cta" />
  </CommonPageShell>
</template>
