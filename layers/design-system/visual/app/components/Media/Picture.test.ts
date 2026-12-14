import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vite-plus/test'
import { computed, defineComponent, h, toValue } from 'vue'

import Picture from './Picture.vue'

// Auto-imported in Nuxt
vi.stubGlobal('computed', computed)
vi.stubGlobal('toValue', toValue)

// Stand-in for NuxtPicture: a <picture> with the passed classes and an <img> with imgAttrs
const NuxtPicture = defineComponent({
  props: { imgAttrs: { type: Object, default: () => ({}) } },
  setup: (props) => () => h('picture', [h('img', props.imgAttrs)]),
})

const render = (props: Record<string, unknown> = {}) =>
  mount(Picture, {
    props: { src: '/a.jpg', alt: 'A', ...props },
    global: { stubs: { NuxtPicture } },
  })

describe('MediaPicture framing', () => {
  it('leaves an unframed picture alone', () => {
    const w = render()
    expect(w.find('picture').classes()).not.toContain('overflow-hidden')
    expect(w.find('img').classes()).not.toContain('object-cover')
  })

  it('maps a named ratio and passes a raw one through', () => {
    expect(render({ ratio: 'video' }).find('picture').attributes('style')).toContain('16 / 9')
    expect(render({ ratio: '2.39' }).find('picture').attributes('style')).toContain('2.39')
  })

  it('clips and fills when framed, with radius and hover classes', () => {
    const w = render({ radius: 'lg', hover: 'zoom', class: 'mine' })
    expect(w.find('picture').classes()).toEqual(
      expect.arrayContaining(['overflow-hidden', 'rounded-lg', 'group', 'mine'])
    )
    expect(w.find('img').classes()).toEqual(
      expect.arrayContaining(['size-full', 'object-cover', 'motion-safe:group-hover:scale-105'])
    )
  })
})
