<script setup lang="ts">
import type { ResidencePage } from '#shared/types/project'

const START_ANCHOR = '#start'
const LOCALE = 'en-US'

const route = useRoute()
const slug = String(route.params.slug)
const code = String(route.params.code)
const page = await useContent<ResidencePage>(`/api/projects/${slug}/residences/${code}`)
const site = useSite()

const describe = ({ project, residence }: ResidencePage): string =>
  `${residence.unit.join(', ')}. ${residence.suiteSqft.toLocaleString(LOCALE)} sq ft at ${project.name.full}, ${project.name.place.join(', ')}.`

usePageSeo({
  title: `${page.value.residence.name} · ${page.value.project.name.full} · ${site.name}`,
  description: describe(page.value),
  image: `/og/${page.value.project.slug}.jpg`,
})

const headerCta = computed(() => ({ label: page.value.project.brochureLabel, href: START_ANCHOR }))
const disclaimer = computed(() => `${site.legal.disclaimer} ${page.value.project.disclaimer}`)
</script>

<template>
  <CommonPageShell :header-cta="headerCta" header-tone="light" :disclaimer="disclaimer">
    <PageResidenceOverview :project="page.project" :residence="page.residence" :more="page.more" />
    <SectionRequestForm
      :slug="page.project.slug"
      :request="page.project.request"
      :budgets="site.budgets"
      :contacts="site.contacts"
      :copy="site.form"
      :privacy-href="site.legal.privacyHref"
    />
  </CommonPageShell>
</template>
