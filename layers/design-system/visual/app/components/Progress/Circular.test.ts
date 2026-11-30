import { mount } from '@vue/test-utils'
import { computed, useId } from 'vue'
import { describe, expect, it, vi } from 'vite-plus/test'

import Circular from './Circular.vue'

// Nuxt auto-imports these; the plain Vue test environment doesn't.
vi.stubGlobal('computed', computed)
vi.stubGlobal('useId', useId)

describe('ProgressCircular', () => {
  it('exposes the value as a progressbar', () => {
    const root = mount(Circular, { props: { progress: 0.42, label: 'Upload' } }).element

    expect(root.getAttribute('role')).toBe('progressbar')
    expect(root.getAttribute('aria-valuenow')).toBe('42')
    expect(root.getAttribute('aria-valuemin')).toBe('0')
    expect(root.getAttribute('aria-valuemax')).toBe('100')
    expect(root.getAttribute('aria-label')).toBe('Upload')
  })

  it('hides the drawing and the visible percentage from assistive tech', () => {
    const wrapper = mount(Circular, { props: { progress: 0.5 } })

    expect(wrapper.find('svg').attributes('aria-hidden')).toBe('true')
    expect(wrapper.find('span').attributes('aria-hidden')).toBe('true')
    expect(wrapper.attributes('aria-label')).toBe('Progress')
  })

  it.each([
    [1.2, '100'],
    [-0.5, '0'],
  ])('clamps progress %s to the 0-1 range', (progress, now) => {
    const wrapper = mount(Circular, { props: { progress } })

    expect(wrapper.attributes('aria-valuenow')).toBe(now)
    expect(wrapper.find('span').text()).toBe(`${now}%`)
    const [arc = 0, total = 0] = (
      wrapper.findAll('circle').at(1)?.attributes('stroke-dasharray') ?? ''
    )
      .split(' ')
      .map(Number)
    expect(total).toBeGreaterThan(0)
    expect(arc).toBeGreaterThanOrEqual(0)
    expect(arc).toBeLessThanOrEqual(total)
  })
})
