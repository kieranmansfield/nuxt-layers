import { createError, defineEventHandler, getQuery } from 'nuxt/server'

import type { MetadataMediaType } from '#layers/metadata/shared/types'

import { searchMetadata } from '../../utils/metadata/search'

const MEDIA_TYPES = new Set<MetadataMediaType>([
  'book',
  'comic',
  'comic-series',
  'manga',
  'graphic-novel',
  'collected-edition',
  'movie',
  'tv-show',
])
const MAX_LIMIT = 50

// getQuery values can be arrays (?q=a&q=b); only a single string counts
const str = (v: unknown) => (typeof v === 'string' ? v : '')

// fallow-ignore-next-line complexity
export default defineEventHandler(async (event) => {
  const query = getQuery(event)

  const q = str(query.q).trim()
  if (!q) throw createError({ status: 400, message: 'q is required' })

  const mediaType = (str(query.mediaType) || undefined) as MetadataMediaType | undefined
  if (mediaType && !MEDIA_TYPES.has(mediaType)) {
    throw createError({ status: 400, message: `Unknown mediaType '${mediaType}'` })
  }

  // Unknown provider ids are dropped by searchMetadata's registry filter
  const providers = str(query.providers)
    ? str(query.providers).split(',').filter(Boolean)
    : undefined

  const rawLimit = query.limit ? Number(query.limit) : 10
  if (!Number.isInteger(rawLimit) || rawLimit < 1) {
    throw createError({ status: 400, message: 'limit must be a positive integer' })
  }
  const limit = Math.min(rawLimit, MAX_LIMIT)

  return searchMetadata({
    query: q,
    ...(mediaType && { mediaType }),
    ...(providers && { providers }),
    limit,
  })
})
