import { createSharedComposable } from '@vueuse/core'

import type { AccentColor } from '#layers/theming/app/types/theme'

export const useAccentColor = createSharedComposable(() => {
  const appConfig = useAppConfig()
  const themeLayer = appConfig.themeLayer as
    | { accents?: AccentColor[]; defaultAccent?: AccentColor }
    | undefined
  const defaultAccent = (themeLayer?.defaultAccent ?? 'blue') as AccentColor

  // useState ensures server value is serialized into the Nuxt payload and reused
  // during hydration, avoiding a mismatch with localStorage (client-only).
  // theme.client.ts reads localStorage after hydration and calls setAccent.
  const accent = useState<AccentColor>('theme-accent', () => defaultAccent)

  // Page-scoped override. Must be useState (not a module-level ref): pages call
  // setPageAccent() during setup, and a plain ref is not carried in the SSR payload,
  // so the server rendered the default accent while the client had the page's.
  const pageAccent = useState<AccentColor | null>('theme-page-accent', () => null)
  const activeAccent = computed<AccentColor>(() => pageAccent.value ?? accent.value)

  function setAccent(color: AccentColor) {
    accent.value = color
    if (import.meta.client) {
      localStorage.setItem('theme-colour', color)
    }
  }

  function setPageAccent(color: AccentColor | null) {
    pageAccent.value = color
  }

  return {
    accent: readonly(accent),
    setAccent,
    pageAccent: readonly(pageAccent),
    setPageAccent,
    activeAccent,
  }
})
