export type StaggerPace = 'tight' | 'base' | 'loose'
export type StaggerOrder = 'start' | 'end' | 'center' | 'random'

/** Milliseconds between children for each pace token. */
export const STAGGER_PACE_MS: Record<StaggerPace, number> = { tight: 50, base: 100, loose: 200 }

export function resolveStaggerMs(stagger: StaggerPace | number): number {
  return typeof stagger === 'number' ? stagger : STAGGER_PACE_MS[stagger]
}

/**
 * Each child's position in the reveal sequence (0 goes first). `center` fans out from the
 * middle, so the two children either side of it share a step. `random` takes `random` as an
 * argument so tests can pin it.
 */
export function staggerSteps(
  count: number,
  order: StaggerOrder,
  random: () => number = Math.random
): number[] {
  const indices = Array.from({ length: count }, (_, i) => i)
  if (order === 'end') return indices.map((i) => count - 1 - i)
  if (order === 'center') {
    const mid = (count - 1) / 2
    return indices.map((i) => Math.ceil(Math.abs(i - mid)))
  }
  if (order === 'random') {
    const shuffled = [...indices]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      const swap = shuffled[i] as number
      shuffled[i] = shuffled[j] as number
      shuffled[j] = swap
    }
    return shuffled
  }
  return indices
}
