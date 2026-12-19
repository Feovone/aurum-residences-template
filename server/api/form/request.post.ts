import Joi from 'joi'
import { EMAIL_PATTERN, FIELD_MAX_LENGTH, MESSAGE_MAX_LENGTH } from '#shared/utils/request-form'

const optional = Joi.string().trim().allow('').max(FIELD_MAX_LENGTH)

const schema = Joi.object({
  project: optional,
  name: Joi.string().trim().max(FIELD_MAX_LENGTH).required(),
  phone: Joi.string().trim().pattern(/\d/).max(FIELD_MAX_LENGTH).required(),
  email: Joi.string().trim().pattern(EMAIL_PATTERN).max(FIELD_MAX_LENGTH).required(),
  bedrooms: optional,
  budget: optional,
  want: optional,
  country: optional,
  source: optional,
  message: Joi.string().trim().allow('').max(MESSAGE_MAX_LENGTH),
  day: optional,
  time: optional,
  website: Joi.string().allow('').max(0),
  started: optional,
})

export default defineEventHandler((event) => handleForm(event, 'request', schema))
