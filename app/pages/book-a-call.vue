<script setup lang="ts">
import type { BookACallPage } from '#shared/types/pages'

const FORM_SLUG = 'book-a-call'

const page = await useContent<BookACallPage>('/api/pages/book-a-call')
const site = useSite()

usePageSeo({ title: `Book a call · ${site.name}`, description: page.value.intro.text })
</script>

<template>
  <CommonPageShell :header-cta="page.headerCta">
    <SectionPageIntro :title="page.intro.title" :text="page.intro.text" center />
    <SectionRequestForm
      :slug="FORM_SLUG"
      :request="page.request"
      :budgets="site.budgets"
      :contacts="site.contacts"
      :copy="site.form"
      :privacy-href="site.legal.privacyHref"
      :schedule="page.schedule"
    />
  </CommonPageShell>
</template>
