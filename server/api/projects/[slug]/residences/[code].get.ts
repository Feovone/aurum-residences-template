export default defineEventHandler((event) =>
  readContent<unknown>(
    'projects',
    contentSegment(getRouterParam(event, 'slug')),
    'residences',
    contentSegment(getRouterParam(event, 'code')),
  ))
