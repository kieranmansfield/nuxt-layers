import type { MetadataProvider } from '#layers/metadata/shared/types'

import { fetchGoogleBooksVolume, searchGoogleBooks } from './client'
import { normaliseGoogleBooksVolume } from './normalise'

export const googleBooksProvider: MetadataProvider = {
  id: 'google-books',
  label: 'Google Books',
  mediaTypes: ['book', 'graphic-novel', 'manga'],

  async search({ query, mediaType, limit = 10 }) {
    const subjectHints: Record<string, string> = {
      'graphic-novel': '+subject:"Comics & Graphic Novels"',
      manga: '+subject:manga',
      book: '+-subject:"Comics & Graphic Novels"+-subject:manga',
    }
    const q = query + (mediaType ? (subjectHints[mediaType] ?? '') : '')
    const res = await searchGoogleBooks(q, limit)
    const records = (res.items ?? []).map((v) => normaliseGoogleBooksVolume(v))
    return mediaType ? records.filter((r) => r.mediaType === mediaType) : records
  },

  async lookup({ providerId }) {
    const volume = await fetchGoogleBooksVolume(providerId)
    return normaliseGoogleBooksVolume(volume)
  },
}
