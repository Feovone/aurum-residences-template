<script setup lang="ts">
import type { Project } from '#shared/types/project'

const SECTIONS = [
  { id: 'media', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'pricing', label: 'Prices' },
  { gated: true, id: 'amen', label: 'Amenities' },
  { gated: true, id: 'location', label: 'Location' },
  { id: 'start', label: 'Private tour' },
]
const START_ANCHOR = '#start'
const TRAILING_COMMA = /,$/

const route = useRoute()
const slug = String(route.params.slug)
const project = await useContent<Project>(`/api/projects/${slug}`)
const site = useSite()
const { absolute, page } = usePublicUrl()

usePageSeo({
  title: `${project.value.name.full} · ${site.name}`,
  description: project.value.hero.statement,
  image: `/og/${project.value.slug}.jpg`,
  imageAlt: project.value.hero.image.alt,
})

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'ApartmentComplex',
  'name': project.value.name.full,
  'description': project.value.hero.statement,
  'image': absolute(project.value.hero.image.src),
  'url': page(`/projects/${project.value.slug}`),
  'address': {
    '@type': 'PostalAddress',
    'streetAddress': (project.value.location.address[0] ?? '').replace(TRAILING_COMMA, ''),
    'addressLocality': project.value.name.place[0],
  },
  'numberOfAccommodationUnits': project.value.building?.residences,
})

const headerCta = computed(() => ({ label: project.value.brochureLabel, href: START_ANCHOR }))
const dockCta = computed(() => ({ label: project.value.pricing.ctas[0]?.label ?? '', href: START_ANCHOR }))
const disclaimer = computed(() => `${site.legal.disclaimer} ${project.value.disclaimer}`)
</script>

<template>
  <CommonPageShell :sections="SECTIONS" :header-cta="headerCta" :dock-cta="dockCta" :disclaimer="disclaimer">
    <PageProjectHero :project="project" />
    <PageProjectMediaBridge :media="project.media" />
    <PageProjectInteriors v-if="project.interiors" :interiors="project.interiors" />
    <PageProjectAbout :about="project.about" />
    <PageProjectDeveloper :developer="project.developer" />
    <PageProjectPricing :pricing="project.pricing" />
    <PageProjectMemberGate
      :slug="project.slug"
      :copy="site.membership"
      :privacy-href="site.legal.privacyHref"
      :privacy-label="site.legal.privacyLabel"
    >
      <PageProjectProgress v-if="project.progress" :progress="project.progress" />
      <PageProjectAmenities :amenities="project.amenities" />
      <PageProjectFeatures v-if="project.wellness" id="wellness" :block="project.wellness" tone="dark" />
      <PageProjectFeatures v-if="project.services" id="services" :block="project.services" />
      <PageProjectNeighborhood v-if="project.neighborhood" :neighborhood="project.neighborhood" />
      <PageProjectLocation :location="project.location" />
    </PageProjectMemberGate>
    <SectionRequestForm
      :slug="project.slug"
      :request="project.request"
      :budgets="site.budgets"
      :contacts="site.contacts"
      :copy="site.form"
      :privacy-href="site.legal.privacyHref"
    />
  </CommonPageShell>
</template>
