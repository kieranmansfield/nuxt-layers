import { neon } from '@neondatabase/serverless'
import { createError } from 'h3'
import { useRuntimeConfig } from 'nitropack/runtime'

export function useSql() {
  const { databaseLayer } = useRuntimeConfig()
  if (!databaseLayer?.url) throw createError('Database URL not configured')
  return neon(databaseLayer.url)
}
