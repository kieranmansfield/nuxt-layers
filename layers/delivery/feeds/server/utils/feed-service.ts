import { getRequestURL, useAppConfig, type RequestEvent } from 'nuxt/server'

import { getContentFeedItems } from './content-adapter'
import {
  createFeedConfig,
  resolveFeedCollection,
  resolveFeedLimit,
  resolveFeedSiteConfig,
  type AppFeedConfig,
} from './feed-config'
import type { FeedConfig, FeedItem } from './types'

export async function buildFeed(
  event: RequestEvent,
  collection?: string,
  options?: { unlimited?: boolean }
): Promise<{ items: FeedItem[]; config: FeedConfig }> {
  const appConfig = useAppConfig() as unknown as AppFeedConfig
  const feedConfig = appConfig.feedsLayer?.feed
  const requestUrl = getRequestURL(event, { xForwardedProto: true })
  const { site, siteUrl } = resolveFeedSiteConfig(appConfig, requestUrl)
  const resolvedCollection = resolveFeedCollection(feedConfig, collection)
  const limit = resolveFeedLimit(feedConfig, options)

  const config = createFeedConfig({ site, siteUrl, collection })
  const items = await getContentFeedItems(event, resolvedCollection, limit)

  return { items, config }
}
