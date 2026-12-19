const DEFAULT_OG_IMAGE = '/og/default.jpg'
const OG_IMAGE_WIDTH = 1200
const OG_IMAGE_HEIGHT = 630

export interface PageSeo {
  title: string
  description: string
  image?: string
  imageAlt?: string
  type?: 'website' | 'article'
  publishedTime?: string
}

export const usePageSeo = (seo: PageSeo): void => {
  const route = useRoute()
  const { asset, absolute, page } = usePublicUrl()
  const url = page(route.path)
  useSeoMeta({
    title: seo.title,
    description: seo.description,
    ogTitle: seo.title,
    ogDescription: seo.description,
    ogType: seo.type ?? 'website',
    ogUrl: url,
    ogImage: absolute(asset(seo.image ?? DEFAULT_OG_IMAGE)),
    ogImageAlt: seo.imageAlt,
    ogImageWidth: OG_IMAGE_WIDTH,
    ogImageHeight: OG_IMAGE_HEIGHT,
    ogImageType: 'image/jpeg',
    articlePublishedTime: seo.publishedTime,
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}

export const useJsonLd = (data: object): void => {
  useHead({
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(data).replace(/</g, '\\u003c') }],
  })
}
