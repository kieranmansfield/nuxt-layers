import { describe, expect, it } from 'vite-plus/test'

import { resolvePointerSpring } from './pointerMotion'

describe('resolvePointerSpring', () => {
  it.each([
    [{ damping: 0.04, stiffness: 0.25 }], // useTiltEffect defaults
    [{ damping: 0.03, stiffness: 0.3 }], // useMagneticElement defaults
  ])('settles on the target, not short of it (%o)', (options) => {
    let value = 0
    for (let i = 0; i < 500; i++) value = resolvePointerSpring(value, 15, options)
    expect(value).toBeCloseTo(15, 6)
  })

  it('moves toward the target each frame', () => {
    expect(resolvePointerSpring(0, 10, { stiffness: 0.5 })).toBe(5)
    expect(resolvePointerSpring(10, 0, { stiffness: 0.5, damping: 0.5 })).toBe(7.5)
  })
})
