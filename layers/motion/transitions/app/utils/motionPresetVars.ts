import type { MotionPresetSettings } from '#layers/core/app/types/motion'
import { resolveDurationMs, resolveEaseCss } from '#layers/core/app/utils/motion'

/** Shipped defaults, also the app.config `transitionsLayer.presets` defaults. */
export const TRANSITIONS_PRESET_DEFAULTS = {
  distance: '1.25rem',
  scale: 0.96,
  blur: '8px',
  duration: 300,
  ease: 'out',
} as const satisfies MotionPresetSettings

/** app.config preset settings → the :root custom properties transitions.css reads. */
export function motionPresetVars(settings: MotionPresetSettings): string {
  const vars: Record<string, string | undefined> = {
    '--motion-distance': settings.distance,
    '--motion-scale': settings.scale === undefined ? undefined : String(settings.scale),
    '--motion-blur': settings.blur,
    '--motion-duration-default':
      settings.duration === undefined ? undefined : `${resolveDurationMs(settings.duration)}ms`,
    '--motion-ease-default':
      settings.ease === undefined ? undefined : resolveEaseCss(settings.ease),
  }
  return Object.entries(vars)
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `${name}: ${value};`)
    .join(' ')
}
