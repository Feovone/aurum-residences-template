export const ASSET_ROOTS = ['/images/', '/video/', '/og/'] as const

const TRAILING_SLASH = /\/$/

export const withAssetBase = (value: string, base: string): string =>
  ASSET_ROOTS.some((root) => value.startsWith(root)) ? `${base.replace(TRAILING_SLASH, '')}${value}` : value
