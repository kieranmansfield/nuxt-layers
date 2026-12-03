import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vite-plus/test'
import { computed, ref, useId } from 'vue'

import TextStroke from './TextStroke.vue'

// Auto-imported in Nuxt
vi.stubGlobal('computed', computed)
vi.stubGlobal('useId', useId)
vi.stubGlobal('usePreferredContrast', () => ref('no-preference'))

describe('TypographyTextStroke', () => {
  it('reads its text from the default slot', () => {
    const w = mount(TextStroke, { slots: { default: 'Outline' } })
    expect(w.find('.sr-only').text()).toBe('Outline')
    expect(w.findAll('text').every((t) => t.text() === 'Outline')).toBe(true)
  })

  it('falls back to the text prop', () => {
    expect(
      mount(TextStroke, { props: { text: 'Prop' } })
        .find('.sr-only')
        .text()
    ).toBe('Prop')
  })

  it('maps tone to a stroke colour; strokeColor wins', () => {
    const stroke = (props: Record<string, unknown>) =>
      mount(TextStroke, { props: { text: 'x', ...props } })
        .find('text[stroke]')
        .attributes('stroke')
    expect(stroke({})).toBe('currentColor')
    expect(stroke({ tone: 'primary' })).toBe('var(--ui-primary)')
    expect(stroke({ tone: 'primary', strokeColor: 'red' })).toBe('red')
  })
})
