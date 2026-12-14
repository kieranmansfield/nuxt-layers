import { describe, expect, it } from 'vite-plus/test'

import { resolveIntensity, resolveSpring } from './spring'

const defaults = { stiffness: 300, damping: 30 }

describe('resolveSpring', () => {
  it('returns the component defaults with no preset', () => {
    expect(resolveSpring(defaults, {})).toEqual(defaults)
  })

  it('scales the defaults by the preset', () => {
    expect(resolveSpring(defaults, { spring: 'bouncy' })).toEqual({ stiffness: 360, damping: 15 })
  })

  it('lets explicit values win over the preset', () => {
    expect(resolveSpring(defaults, { spring: 'stiff', damping: 5 })).toEqual({
      stiffness: 600,
      damping: 5,
    })
  })

  it('merges an app.config retune per key', () => {
    expect(resolveSpring(defaults, { spring: 'gentle' }, { gentle: { stiffness: 1 } })).toEqual({
      stiffness: 300,
      damping: 37.5,
    })
  })
})

describe('resolveIntensity', () => {
  it('scales the default amount, and an explicit amount wins', () => {
    expect(resolveIntensity(10, undefined)).toBe(10)
    expect(resolveIntensity(10, undefined, 'strong')).toBe(17.5)
    expect(resolveIntensity(10, 3, 'strong')).toBe(3)
  })
})
