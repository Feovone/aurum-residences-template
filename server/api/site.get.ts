import type { Site } from '#shared/types/site'

export default defineEventHandler(() => readContent<Site>('site'))
