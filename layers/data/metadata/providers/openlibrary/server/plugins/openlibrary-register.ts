import { defineNitroPlugin } from 'nitropack/runtime'

import { registerProvider } from '#layers/metadata/server/utils/metadata/provider-registry'

import { openLibraryProvider } from '../utils/metadata-openlibrary/provider'

export default defineNitroPlugin(() => {
  registerProvider(openLibraryProvider)
})
