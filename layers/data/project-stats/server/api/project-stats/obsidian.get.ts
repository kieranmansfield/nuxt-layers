import { defineCachedFunction } from 'nitropack/runtime'
import { createError, defineEventHandler, getQuery } from 'nuxt/server'

import { isObsidianPluginId } from '#layers/project-stats/shared/ids'

import { fetchObsidianPluginStats } from '../../utils/project-stats/obsidian'

// The directory's download stats update roughly daily, so a few hours is plenty
const cachedPluginStats = defineCachedFunction((id: string) => fetchObsidianPluginStats(id), {
  name: 'obsidian-plugin',
  group: 'project-stats',
  swr: true,
  maxAge: 6 * 60 * 60,
  getKey: (id: string) => id,
})

export default defineEventHandler((event) => {
  const { id: rawId } = getQuery(event)
  const id = typeof rawId === 'string' ? rawId.trim() : ''
  if (!isObsidianPluginId(id)) {
    throw createError({ status: 400, statusText: 'Expected ?id=<plugin-id>' })
  }
  return cachedPluginStats(id)
})
