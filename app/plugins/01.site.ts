import type { Site } from '#shared/types/site'

export default defineNuxtPlugin(async () => {
  const site = useSiteState()
  if (!site.value) site.value = await $fetch<Site>('/api/site')
})
