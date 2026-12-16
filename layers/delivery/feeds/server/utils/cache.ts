import { createHash } from 'node:crypto'

import type { RequestEvent } from 'nuxt/server'

export function setFeedCacheHeaders(event: RequestEvent, content: string): void {
  const etag = `"${createHash('md5').update(content).digest('hex')}"`
  event.res.headers.set('ETag', etag)
  event.res.headers.set('Cache-Control', 'public, max-age=300, s-maxage=3600')
}
