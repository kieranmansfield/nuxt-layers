import { defineEventHandler } from 'nuxt/server'

import { getProviders } from '../../utils/metadata/provider-registry'

export default defineEventHandler(() => {
  return getProviders().map((p) => ({
    id: p.id,
    label: p.label,
    mediaTypes: p.mediaTypes,
  }))
})
