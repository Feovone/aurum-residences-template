import type { H3Event } from 'h3'
import type { ObjectSchema, ValidationError } from 'joi'
import { uuidv7 } from 'uuidv7'
import { FormStatus, type FormResponse } from '#shared/utils/request-form'

const invalidKeys = (error: ValidationError | undefined): string[] =>
  [...new Set((error?.details ?? []).map((detail) => String(detail.path[0] ?? '')).filter(Boolean))]

export const handleForm = async (event: H3Event, kind: string, schema: ObjectSchema): Promise<FormResponse> => {
  const body: unknown = await readBody(event)
  const { error, value } = schema.validate(body, { abortEarly: false, stripUnknown: true })
  const invalid = invalidKeys(error)
  const id = uuidv7()
  if (invalid.length) {
    logger.info({ id, kind, invalid }, 'form rejected')
    return { status: FormStatus.Error, invalid }
  }
  logger.info({ id, kind, fields: Object.keys(value as object) }, 'form accepted')
  return { status: FormStatus.Ok, invalid: [] }
}
