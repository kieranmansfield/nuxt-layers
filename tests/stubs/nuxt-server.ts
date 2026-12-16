// Unit tests run without Nitro, so `nuxt/server` can't load its virtual modules.
// Config helpers forward to vi.stubGlobal mocks, like the nitropack/runtime stub.
export { createError } from 'h3'

const forward =
  (name: string) =>
  (...args: unknown[]) =>
    (globalThis as unknown as Record<string, (...a: unknown[]) => unknown>)[name]?.(...args)

export const useRuntimeConfig = forward('useRuntimeConfig')
export const useAppConfig = forward('useAppConfig')
