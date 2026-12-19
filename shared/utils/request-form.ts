export const REQUEST_FIELDS = [
  'name', 'phone', 'email', 'bedrooms', 'budget', 'want', 'country', 'source', 'message', 'day', 'time',
] as const

export type RequestField = (typeof REQUEST_FIELDS)[number]
export type RequestPayload = Record<RequestField, string>

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const FIELD_MAX_LENGTH = 200
export const MESSAGE_MAX_LENGTH = 2000

export const FormStatus = { Ok: 'ok', Error: 'error' } as const
export type FormStatus = (typeof FormStatus)[keyof typeof FormStatus]

export interface FormResponse {
  status: FormStatus
  invalid: string[]
}

export const normalizeRequest = (raw: Record<string, unknown>): RequestPayload => {
  const read = (key: RequestField): string => {
    const value = raw[key]
    return typeof value === 'string' ? value.trim() : ''
  }
  return Object.fromEntries(REQUEST_FIELDS.map((key) => [key, read(key)])) as RequestPayload
}

const maxLengthFor = (field: RequestField): number =>
  field === 'message' ? MESSAGE_MAX_LENGTH : FIELD_MAX_LENGTH

export const invalidRequestFields = (payload: RequestPayload): RequestField[] => {
  const invalid: RequestField[] = []
  if (!payload.name) invalid.push('name')
  if (!payload.phone || !/\d/.test(payload.phone)) invalid.push('phone')
  if (!EMAIL_PATTERN.test(payload.email)) invalid.push('email')
  for (const field of REQUEST_FIELDS) {
    if (payload[field].length > maxLengthFor(field) && !invalid.includes(field)) invalid.push(field)
  }
  return invalid
}
