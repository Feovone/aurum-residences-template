<script setup lang="ts">
import type { LegalPage } from '#shared/types/pages'

const DESCRIPTION = 'Our privacy policy and the notes that apply to every project on this site.'

const page = await useContent<LegalPage>('/api/pages/legal')
const site = useSite()

usePageSeo({ title: `Legal · ${site.name}`, description: DESCRIPTION })
</script>

<template>
  <CommonPageShell :header-cta="page.cta" header-tone="light">
    <PageLegalDoc :page="page" />
  </CommonPageShell>
</template>
