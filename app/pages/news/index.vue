<script setup lang="ts">
import type { NewsPage } from '#shared/types/news'

const page = await useContent<NewsPage>('/api/pages/news')
const site = useSite()
const category = ref<string>(NEWS_ALL_CATEGORY)

usePageSeo({ title: `News & insights · ${site.name}`, description: page.value.intro.text })
</script>

<template>
  <CommonPageShell :header-cta="page.cta.button">
    <SectionPageIntro :title="page.intro.title" :text="page.intro.text" center>
      <PageNewsCats v-model="category" :articles="page.articles" :categories="page.categories" />
    </SectionPageIntro>
    <PageNewsBrowser :articles="page.articles" :categories="page.categories" :cat="category" />
    <SectionCtaBand :cta="page.cta" />
  </CommonPageShell>
</template>
