import { useStorage } from 'nitropack/runtime'
import {
  type RequestEvent,
  createError,
  defineEventHandler,
  getRequestHeader,
  getRequestIP,
  readBody,
} from 'nuxt/server'

import { sendContactEmail } from '#layers/mailer/server/utils/email'
import { mailerLayerHooks } from '#layers/mailer/server/utils/hooks'

import { contactSchema } from '../../shared/utils/contact-schema'
import { checkRateLimit, type RateLimitStorage } from '../utils/rate-limit'

// Netlify's client IP header can't be set by the client; X-Forwarded-For's first entry can
function clientIp(event: RequestEvent) {
  return (
    getRequestHeader(event, 'x-nf-client-connection-ip') ??
    getRequestIP(event, { xForwardedFor: true }) ??
    'unknown'
  )
}

export default defineEventHandler(async (event) => {
  const storage = useStorage('rate-limit') as RateLimitStorage
  if (!(await checkRateLimit(storage, clientIp(event)))) {
    throw createError({
      status: 429,
      statusText: 'Too many requests. Please try again later.',
    })
  }

  const body = await readBody(event)
  const result = contactSchema.safeParse(body)

  if (!result.success) {
    throw createError({ status: 400, data: result.error.flatten().fieldErrors })
  }

  const data = result.data
  await mailerLayerHooks.callHook('contact:submitted', data)

  const emailResult = await sendContactEmail(data)

  if (emailResult.success) {
    await mailerLayerHooks.callHook('contact:sent', { ...data, messageId: emailResult.messageId })
    return { success: true }
  }

  await mailerLayerHooks.callHook('contact:failed', { ...data, error: emailResult.error })
  throw createError({
    status: 500,
    statusText: 'Failed to send message. Please try again later.',
  })
})
