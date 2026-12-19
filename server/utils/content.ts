import Joi from 'joi'
import { withAssetBase } from '#shared/utils/asset-path'

const CONTENT_STORAGE = 'assets:content'
const segmentSchema = Joi.string().pattern(/^[a-z0-9-]+$/).max(120).required()

export const contentSegment = (value: string | undefined): string => {
  const { error, value: safe } = segmentSchema.validate(value)
  if (error) throw createError({ statusCode: 404, statusMessage: 'Not found' })
  return safe as string
}

const rebase = (value: unknown, base: string): unknown => {
  if (typeof value === 'string') return withAssetBase(value, base)
  if (Array.isArray(value)) return value.map((item) => rebase(item, base))
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, rebase(item, base)]))
  }
  return value
}

export const readContent = async <T>(...segments: string[]): Promise<T> => {
  const data = await useStorage(CONTENT_STORAGE).getItem<T>(`${segments.join(':')}.json`)
  if (data === null) throw createError({ statusCode: 404, statusMessage: 'Not found' })
  return rebase(data, useRuntimeConfig().app.baseURL) as T
}
