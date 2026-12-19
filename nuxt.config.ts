import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const BASE_URL = process.env.NUXT_APP_BASE_URL ?? '/'
const DATA_DIR = fileURLToPath(new URL('./server/data', import.meta.url))
const JSON_EXT = /\.json$/

const slugsIn = (dir: string): string[] =>
  readdirSync(`${DATA_DIR}/${dir}`).filter((name) => JSON_EXT.test(name)).map((name) => name.replace(JSON_EXT, ''))

const residenceRoutes = (project: string): string[] =>
  slugsIn(`projects/${project}/residences`).map((code) => `/projects/${project}/residences/${code}`)

const contentRoutes = (): string[] => [
  ...slugsIn('projects').flatMap((slug) => [`/projects/${slug}`, ...residenceRoutes(slug)]),
  ...slugsIn('articles').map((slug) => `/news/${slug}`),
  ...slugsIn('services').map((slug) => `/services/${slug}`),
]

const apiRoutes = (): string[] => [
  '/api/site',
  ...slugsIn('pages').map((name) => `/api/pages/${name}`),
  ...slugsIn('articles').map((slug) => `/api/articles/${slug}`),
  ...slugsIn('services').map((slug) => `/api/services/${slug}`),
]

export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  typescript: { strict: true, typeCheck: false },
  runtimeConfig: { public: { siteUrl: '' } },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
      link: [
        { rel: 'icon', href: `${BASE_URL}favicon.ico`, sizes: '48x48' },
        { rel: 'icon', href: `${BASE_URL}icon.svg`, type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: `${BASE_URL}apple-touch-icon.png` },
        { rel: 'manifest', href: `${BASE_URL}manifest.webmanifest` },
      ],
    },
  },
  nitro: {
    serverAssets: [{ baseName: 'content', dir: './data' }],
    prerender: { crawlLinks: true, routes: ['/', ...contentRoutes(), ...apiRoutes()] },
  },
})
