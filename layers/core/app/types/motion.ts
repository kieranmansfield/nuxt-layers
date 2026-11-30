import type { MotionDuration, MotionEase } from './tokens'

/**
 * Entrance presets shared by every motion layer (MotionTransition, MotionStaggered, page
 * transitions). Each one names a "from" state; transitions.css defines them once as custom
 * properties, so the same name looks the same wherever it's used.
 */
export type MotionPreset =
  | 'fade'
  | 'rise'
  | 'drop'
  | 'slide-start'
  | 'slide-end'
  | 'scale'
  | 'blur'
  | 'clip-up'

/**
 * Site-wide retune for every preset, set in app.config `transitionsLayer.presets` and written to
 * :root custom properties by the transitions layer.
 */
// fallow-ignore-next-line unused-type -- consumed through the #layers alias
export type MotionPresetSettings = {
  /** How far rise/drop/slide presets travel, as a CSS length */
  distance?: string
  /** Starting scale for the scale preset */
  scale?: number
  /** Starting blur for the blur preset, as a CSS length */
  blur?: string
  /** Default duration: milliseconds, or a token */
  duration?: MotionDuration | number
  /** Default ease: a token, or any CSS easing */
  ease?: MotionEase | (string & {})
}

/**
 * Timing for any motion prop. Durations are always milliseconds (or a token) — v6 mixed ms,
 * seconds and percent-of-viewport under the same `duration` name.
 * `| undefined` on each is explicit (not just `?`) for exactOptionalPropertyTypes.
 */
// fallow-ignore-next-line unused-type -- public API for consumers (MIGRATION-v7.0.0.md)
export type TimingProps = {
  duration?: MotionDuration | number | undefined
  delay?: number | undefined
  ease?: MotionEase | (string & {}) | undefined
}
