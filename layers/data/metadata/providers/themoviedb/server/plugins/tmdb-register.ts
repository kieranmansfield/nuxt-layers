import { defineNitroPlugin } from 'nitropack/runtime'

import { registerProvider } from '#layers/metadata/server/utils/metadata/provider-registry'

import { tmdbProvider } from '../utils/metadata-tmdb/provider'

export default defineNitroPlugin(() => {
  registerProvider(tmdbProvider)
})
