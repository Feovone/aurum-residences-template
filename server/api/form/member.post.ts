import Joi from 'joi'
import { EMAIL_PATTERN, FIELD_MAX_LENGTH } from '#shared/utils/request-form'

const schema = Joi.object({
  project: Joi.string().trim().allow('').max(FIELD_MAX_LENGTH),
  email: Joi.string().trim().pattern(EMAIL_PATTERN).max(FIELD_MAX_LENGTH).required(),
  company: Joi.string().allow('').max(0),
})

export default defineEventHandler((event) => handleForm(event, 'member', schema))
