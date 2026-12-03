import { afterEach, describe, expect, it, vi } from 'vite-plus/test'

import { MetadataProviderError } from './errors'
import { providerFetch } from './provider-fetch'

afterEach(() => vi.unstubAllGlobals())

describe('providerFetch', () => {
  it('returns the fetched body', async () => {
    vi.stubGlobal(
      '$fetch',
      vi.fn(async () => ({ ok: true }))
    )
    await expect(providerFetch('tmdb', 'https://x.test')).resolves.toEqual({ ok: true })
  })

  it('wraps failures in a MetadataProviderError for the provider', async () => {
    vi.stubGlobal(
      '$fetch',
      vi.fn(async () => {
        throw new Error('boom')
      })
    )
    const err: unknown = await providerFetch('tmdb', 'https://x.test').catch((e: unknown) => e)
    expect(err).toBeInstanceOf(MetadataProviderError)
    if (!(err instanceof MetadataProviderError)) return
    expect(err.provider).toBe('tmdb')
    expect(err.message).toContain('API error')
  })
})
