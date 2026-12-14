import { defineNitroPlugin } from 'nitropack/runtime'

import { registerProvider } from '#layers/metadata/server/utils/metadata/provider-registry'

import { googleBooksProvider } from '../utils/metadata-google-books/provider'

export default defineNitroPlugin(() => {
  registerProvider(googleBooksProvider)
})
