import { defineEventHandler, setHeader } from 'h3'

import { setFeedCacheHeaders } from '../../../utils/cache'
import { buildFeed } from '../../../utils/feed-service'
import { toRSS } from '../../../utils/formats/rss'

export default defineEventHandler(async (event) => {
  const { items, config } = await buildFeed(event, undefined, { unlimited: true })
  const content = toRSS(items, config)
  setFeedCacheHeaders(event, content)
  setHeader(event, 'Content-Type', 'text/xml; charset=utf-8')
  return content
})
