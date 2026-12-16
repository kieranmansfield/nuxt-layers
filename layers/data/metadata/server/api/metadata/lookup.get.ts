import { defineEventHandler, getQuery } from 'nuxt/server'

import { resolveRecord } from '../../utils/metadata/resolve-record'

// getQuery values can be arrays (?id=a&id=b); only a single string counts
const str = (v: unknown) => (typeof v === 'string' ? v : '')

export default defineEventHandler(async (event) => {
  const query = getQuery(event)

  const { record } = await resolveRecord({
    provider: str(query.provider).trim(),
    providerId: str(query.providerId).trim(),
    ...(str(query.resourceType) && { resourceType: str(query.resourceType) }),
  })
  return record
})
