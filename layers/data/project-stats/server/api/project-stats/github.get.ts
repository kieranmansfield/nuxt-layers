import { defineCachedFunction } from 'nitropack/runtime'
import { createError, defineEventHandler, getQuery, useRuntimeConfig } from 'nuxt/server'

import { parseGithubRepo } from '#layers/project-stats/shared/ids'

import { fetchGithubRepoStats } from '../../utils/project-stats/github'

// Keyed by repo only — the token changes the rate limit, not the response. Errors aren't
// cached, and an expired entry is served while it refreshes (swr).
const cachedRepoStats = defineCachedFunction(
  (slug: string) => fetchGithubRepoStats(slug, useRuntimeConfig().projectStatsLayer?.githubToken),
  {
    name: 'github-repo',
    group: 'project-stats',
    swr: true,
    maxAge: 60 * 60,
    getKey: (slug: string) => slug.toLowerCase(),
  }
)

export default defineEventHandler((event) => {
  const { repo } = getQuery(event)
  const slug = parseGithubRepo(typeof repo === 'string' ? repo : '')
  if (!slug) {
    throw createError({ status: 400, statusText: 'Expected ?repo=owner/name' })
  }
  return cachedRepoStats(slug)
})
