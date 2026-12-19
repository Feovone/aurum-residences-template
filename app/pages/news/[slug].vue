<script setup lang="ts">
import type { LinkItem } from '#shared/types/common'
import type { ArticlePage } from '#shared/types/news'

const ALL_ARTICLES: LinkItem = { label: 'All articles', href: '/news' }

const route = useRoute()
const slug = String(route.params.slug)
const page = await useContent<ArticlePage>(`/api/articles/${slug}`)
const site = useSite()
const { absolute, page: pageUrl } = usePublicUrl()
const article = page.value.article

usePageSeo({
  title: `${article.title} · ${site.name}`,
  description: article.standfirst,
  type: 'article',
  publishedTime: article.date,
})
useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.title,
  description: article.standfirst,
  datePublished: article.date,
  image: absolute(article.image.src),
  publisher: { '@type': 'Organization', name: site.name },
})
</script>

<template>
  <CommonPageShell :header-cta="page.cta.button">
    <PageNewsArticle
      :article="page.article"
      :category="page.category"
      :projects="page.projects"
      :more="page.more"
      :all="ALL_ARTICLES"
      :url="pageUrl(`/news/${page.article.slug}`)"
    />
    <SectionCtaBand :cta="page.cta" />
  </CommonPageShell>
</template>
