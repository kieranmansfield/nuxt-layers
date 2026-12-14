/**
 * Spring and intensity presets for the pointer- and velocity-driven components (MotionMagnetic,
 * MotionTilt, MotionVelocityEffect, MotionMarqueeText). Each component keeps its own tuned
 * stiffness/damping/amount; a preset scales those defaults, so one name feels alike everywhere.
 */
export type SpringPreset = 'gentle' | 'snappy' | 'bouncy' | 'stiff'
export type MotionIntensity = 'subtle' | 'base' | 'strong'

/** Multipliers on a component's own stiffness and damping */
export type SpringScale = { stiffness: number; damping: number }

export const SPRING_PRESETS: Record<SpringPreset, SpringScale> = {
  gentle: { stiffness: 0.5, damping: 1.25 },
  snappy: { stiffness: 1.5, damping: 1 },
  bouncy: { stiffness: 1.2, damping: 0.5 },
  stiff: { stiffness: 2, damping: 1.5 },
}

/** Multipliers on a component's own amount (strength, maxTilt, effect intensity) */
export const INTENSITY_SCALE: Record<MotionIntensity, number> = {
  subtle: 0.5,
  base: 1,
  strong: 1.75,
}

type Spring = { stiffness: number; damping: number }

/** Explicit stiffness/damping win; otherwise the preset scales the component's defaults. */
export function resolveSpring(
  defaults: Spring,
  props: {
    spring?: SpringPreset | undefined
    stiffness?: number | undefined
    damping?: number | undefined
  },
  presets: Partial<Record<SpringPreset, Partial<SpringScale>>> = {}
): Spring {
  const scale = props.spring ? { ...SPRING_PRESETS[props.spring], ...presets[props.spring] } : null
  return {
    stiffness: props.stiffness ?? defaults.stiffness * (scale?.stiffness ?? 1),
    damping: props.damping ?? defaults.damping * (scale?.damping ?? 1),
  }
}

/** An explicit amount wins; otherwise the intensity scales the component's default amount. */
export function resolveIntensity(
  fallback: number,
  explicit: number | undefined,
  intensity: MotionIntensity = 'base'
): number {
  return explicit ?? fallback * INTENSITY_SCALE[intensity]
}
