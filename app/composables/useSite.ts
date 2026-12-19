import type { Site } from '#shared/types/site'

export const SITE_STATE_KEY = 'site'

export const useSiteState = () => useState<Site | null>(SITE_STATE_KEY, () => null)

export const useSite = (): Site => {
  const site = useSiteState()
  if (!site.value) throw new Error('useSite() called before the site plugin loaded the content')
  return site.value
}
