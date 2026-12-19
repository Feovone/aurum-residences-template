import { joinURL } from 'ufo'
import { withAssetBase } from '#shared/utils/asset-path'

export interface PublicUrl {
  asset: (path: string) => string
  absolute: (path: string) => string
  page: (path: string) => string
}

export const usePublicUrl = (): PublicUrl => {
  const config = useRuntimeConfig()
  const base = config.app.baseURL
  const siteUrl = config.public.siteUrl
  const asset = (path: string): string => withAssetBase(path, base)
  const absolute = (path: string): string => (siteUrl ? new URL(path, siteUrl).href : path)
  const page = (path: string): string => absolute(joinURL(base, path))
  return { asset, absolute, page }
}
