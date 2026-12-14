import { defineEventHandler, setHeader } from 'h3'

import { setFeedCacheHeaders } from '../../utils/cache'
import { buildFeed } from '../../utils/feed-service'
import { toJSONFeed } from '../../utils/formats/json'

export default defineEventHandler(async (event) => {
  const { items, config } = await buildFeed(event)
  const body = toJSONFeed(items, config)
  const content = JSON.stringify(body)
  setFeedCacheHeaders(event, content)
  setHeader(event, 'Content-Type', 'application/feed+json; charset=utf-8')
  return body
})
