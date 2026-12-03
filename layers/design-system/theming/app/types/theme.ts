/**
 * Theme layer type definitions
 *
 * Types for accent colors, user preference overrides,
 * and the theme preferences interface.
 */

import type { AccentColor } from '#types'

export type { AccentColor }

export type PreferenceOverride = 'system' | 'on' | 'off'

/**
 * UButton props for the ThemePicker trigger. Plain strings: Nuxt UI's ButtonProps is derived from
 * the resolved app config, so using it inside app.config.ts would be a type cycle.
 */
export type ThemePickerTrigger = {
  label?: string
  icon?: string
  trailingIcon?: string
  color?: string
  variant?: string
  size?: string
  square?: boolean
  class?: string
}
