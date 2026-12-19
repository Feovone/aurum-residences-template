export default defineEventHandler((event) =>
  readContent<unknown>('services', contentSegment(getRouterParam(event, 'slug'))))
