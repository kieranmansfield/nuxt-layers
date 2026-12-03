import { describe, expect, it } from 'vite-plus/test'

import { resolveStaggerMs, staggerSteps } from './stagger'

describe('staggerSteps', () => {
  it('goes first to last for start, and reversed for end', () => {
    expect(staggerSteps(4, 'start')).toEqual([0, 1, 2, 3])
    expect(staggerSteps(4, 'end')).toEqual([3, 2, 1, 0])
  })

  it('fans out from the middle for center', () => {
    expect(staggerSteps(5, 'center')).toEqual([2, 1, 0, 1, 2])
    expect(staggerSteps(4, 'center')).toEqual([2, 1, 1, 2])
  })

  it('uses every step exactly once for random', () => {
    let seed = 0.3
    const steps = staggerSteps(6, 'random', () => (seed = (seed * 9301 + 0.49297) % 1))
    expect(steps.toSorted((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5])
  })
})

describe('resolveStaggerMs', () => {
  it('maps pace tokens and passes numbers through', () => {
    expect(resolveStaggerMs('tight')).toBe(50)
    expect(resolveStaggerMs(80)).toBe(80)
  })
})
