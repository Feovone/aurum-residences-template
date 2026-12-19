import pino from 'pino'

export const logger = pino({ name: 'aurum', level: process.env.LOG_LEVEL ?? 'info' })
