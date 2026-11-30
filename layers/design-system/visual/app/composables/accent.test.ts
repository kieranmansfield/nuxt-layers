import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { computed } from 'vue'
import { describe, expect, it, vi } from 'vite-plus/test'

import { useAccentBlob } from './accent'

// Nuxt auto-imports computed; the plain test environment doesn't.
vi.stubGlobal('computed', computed)

describe('useAccentBlob', () => {
  it('passes opacity as a variable so the reduced-transparency rule can hide the blob', () => {
    const { style } = useAccentBlob({ x: 10, y: 20, opacity: 40 })

    expect(style.value).not.toHaveProperty('opacity')
    expect(style.value).toHaveProperty('--accent-blob-opacity', 0.4)
  })

  it('keeps the reduced-transparency rule in visual.css', () => {
    const css = readFileSync(
      fileURLToPath(new URL('../assets/css/visual.css', import.meta.url)),
      'utf8'
    )

    expect(css).toContain('opacity: var(--accent-blob-opacity')
    expect(css).toMatch(/\[data-theme-transparency='reduced'\] \.accent-blob \{\s*opacity: 0;/)
  })
})
