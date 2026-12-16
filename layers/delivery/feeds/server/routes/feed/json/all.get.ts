import { defineEventHandler } from 'nuxt/server'

import { setFeedCacheHeaders } from '../../../utils/cache'
import { buildFeed } from '../../../utils/feed-service'
import { toJSONFeed } from '../../../utils/formats/json'

export default defineEventHandler(async (event) => {
  const { items, config } = await buildFeed(event, undefined, { unlimited: true })
  const content = toJSONFeed(items, config)
  setFeedCacheHeaders(event, JSON.stringify(content))
  event.res.headers.set('Content-Type', 'application/feed+json; charset=utf-8')
  return content
})
