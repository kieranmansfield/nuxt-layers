import { defineNitroPlugin } from 'nitropack/runtime'

import { registerProvider } from '#layers/metadata/server/utils/metadata/provider-registry'

import { comicVineProvider } from '../utils/metadata-comicvine/provider'

export default defineNitroPlugin(() => {
  registerProvider(comicVineProvider)
})
