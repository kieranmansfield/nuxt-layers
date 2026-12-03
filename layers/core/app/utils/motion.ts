import { DURATION_MS, type MotionDuration, type MotionEase } from '../types/tokens'

const EASE_CSS: Record<MotionEase, string> = {
  out: 'var(--ease-out)',
  'in-out': 'var(--ease-in-out)',
  emphasized: 'var(--ease-emphasized)',
  spring: 'var(--ease-spring)',
}

/** A duration token or a number of milliseconds → milliseconds. */
export function resolveDurationMs(duration: MotionDuration | number): number {
  return typeof duration === 'number' ? duration : DURATION_MS[duration]
}

/** An ease token → its `var(--ease-*)`; any other string passes through as raw CSS. */
export function resolveEaseCss(ease: string): string {
  return Object.hasOwn(EASE_CSS, ease) ? EASE_CSS[ease as MotionEase] : ease
}
