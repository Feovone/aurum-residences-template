<script setup lang="ts">
import type { ContactPage } from '#shared/types/pages'
import type { LinkItem, ScriptTitle } from '#shared/types/common'

const FORM_SLUG = 'contact'
const START_ANCHOR = '#start'
const FAQ_TITLE: ScriptTitle = { script: 'Questions', text: 'buyers ask first' }
const FAQ_MORE: LinkItem = { label: 'All questions', href: '/faq' }

const page = await useContent<ContactPage>('/api/pages/contact')
const site = useSite()

usePageSeo({ title: `Contact · ${site.name}`, description: page.value.text })

const headerCta = computed<LinkItem>(() => ({ label: page.value.request.wants[0] ?? '', href: START_ANCHOR }))
const faqGroups = computed(() => [{ name: '', items: page.value.questions }])
</script>

<template>
  <CommonPageShell :header-cta="headerCta">
    <SectionPageIntro :title="page.title" :text="page.text" :button="page.button" center />
    <PageContactBody :contacts="site.contacts" :social="site.social" :markets="page.markets" />
    <SectionFaq id="faq" :title="FAQ_TITLE" :groups="faqGroups" :more="FAQ_MORE" />
    <SectionRequestForm
      :slug="FORM_SLUG"
      :request="page.request"
      :budgets="site.budgets"
      :contacts="site.contacts"
      :copy="site.form"
      :privacy-href="site.legal.privacyHref"
    />
  </CommonPageShell>
</template>
