export default defineEventHandler((event) =>
  readContent<unknown>('articles', contentSegment(getRouterParam(event, 'slug'))))
