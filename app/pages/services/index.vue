<script setup lang="ts">
import type { ServicesPage } from '#shared/types/services'

const FALLBACK_NEXT = 'start'
const ODD = 1

const page = await useContent<ServicesPage>('/api/pages/services')
const site = useSite()

usePageSeo({ title: `Services · ${site.name}`, description: page.value.hero.text })

const isLast = (index: number): boolean => index === page.value.services.length - 1
</script>

<template>
  <CommonPageShell :header-cta="page.cta.button">
    <SectionPageHero :block="page.hero" :next="page.services[0]?.slug ?? FALLBACK_NEXT" />
    <SectionSplit
      v-for="(service, index) in page.services"
      :id="service.slug"
      :key="service.slug"
      :flip="index % 2 === ODD"
      :class="{ 'split-last': isLast(index) }"
      :block="{
        title: service.title,
        text: service.summary,
        rows: [],
        image: service.hero.image,
        more: { label: page.more, href: `/services/${service.slug}` },
      }"
    />
    <SectionCtaBand :cta="page.cta" />
  </CommonPageShell>
</template>

<style scoped>
.split-last{border-bottom:1px solid var(--line)}
</style>
