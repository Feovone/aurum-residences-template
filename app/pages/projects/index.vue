<script setup lang="ts">
import type { ProjectsPage } from '#shared/types/projects-page'

const page = await useContent<ProjectsPage>('/api/pages/projects')
const site = useSite()

usePageSeo({ title: `Projects · ${site.name}`, description: page.value.text })
</script>

<template>
  <CommonPageShell :header-cta="page.cta.button" header-tone="light">
    <PageProjectsBrowser
      :title="`${page.title.script} ${page.title.text}`"
      :cards="page.cards"
      :residences="page.residences"
      :collections="page.collections"
      :promos="page.promos"
    />
    <SectionCtaBand :cta="page.cta" />
  </CommonPageShell>
</template>
