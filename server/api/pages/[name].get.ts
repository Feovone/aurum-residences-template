export default defineEventHandler((event) =>
  readContent<unknown>('pages', contentSegment(getRouterParam(event, 'name'))))
