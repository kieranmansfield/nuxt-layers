import { defineEventHandler } from 'nuxt/server'

import { setFeedCacheHeaders } from '../../../utils/cache'
import { buildFeed } from '../../../utils/feed-service'
import { toAtom } from '../../../utils/formats/atom'

export default defineEventHandler(async (event) => {
  const { items, config } = await buildFeed(event, undefined, { unlimited: true })
  const content = toAtom(items, config)
  setFeedCacheHeaders(event, content)
  event.res.headers.set('Content-Type', 'text/xml; charset=utf-8')
  return content
})
