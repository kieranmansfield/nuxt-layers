import { drizzle } from 'drizzle-orm/neon-http'

import { useSql } from './sql'

export function useDrizzle<TSchema extends Record<string, unknown>>(schema: TSchema) {
  return drizzle(useSql(), { schema })
}
