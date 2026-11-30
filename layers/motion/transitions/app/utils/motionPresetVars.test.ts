import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vite-plus/test'

import { motionPresetVars, TRANSITIONS_PRESET_DEFAULTS } from './motionPresetVars'

describe('motionPresetVars', () => {
  it('writes only the settings that are set, resolving tokens', () => {
    expect(motionPresetVars({ distance: '2rem', duration: 'fast', ease: 'spring' })).toBe(
      '--motion-distance: 2rem; --motion-duration-default: 150ms; --motion-ease-default: var(--ease-spring);'
    )
    expect(motionPresetVars({})).toBe('')
  })

  // The CSS carries the same defaults so presets work before (or without) the plugin
  it('matches the defaults in transitions.css', () => {
    const css = readFileSync(new URL('../assets/css/transitions.css', import.meta.url), 'utf8')
    for (const decl of motionPresetVars(TRANSITIONS_PRESET_DEFAULTS).split('; ')) {
      expect(css).toContain(decl.replace(/;$/, ''))
    }
  })
})
