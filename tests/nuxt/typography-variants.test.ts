import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vite-plus/test'

import CodeBlock from '../../layers/design-system/typography/app/components/Typography/CodeBlock.vue'
import Headline from '../../layers/design-system/typography/app/components/Typography/Headline.vue'
import QuoteBlock from '../../layers/design-system/typography/app/components/Typography/QuoteBlock.vue'
import Typography from '../../layers/design-system/typography/app/components/Typography/index.vue'

describe('Typography variants', () => {
  it('renders a heading at its level with the stepped default', async () => {
    const wrapper = await mountSuspended(Typography, {
      props: { variant: 'heading', level: 2 },
      slots: { default: 'Title' },
    })
    expect(wrapper.element.tagName).toBe('H2')
    expect(wrapper.classes()).toContain('font-bold')
    expect(wrapper.attributes('style')).toContain('--step: calc(var(--step-display) - 1)')
  })

  it('renders code inside pre with the language class', async () => {
    const wrapper = await mountSuspended(Typography, {
      props: { variant: 'code', language: 'ts' },
      slots: { default: 'const a = 1' },
    })
    expect(wrapper.element.tagName).toBe('PRE')
    expect(wrapper.attributes('data-language')).toBe('ts')
    expect(wrapper.find('code').classes()).toEqual(
      expect.arrayContaining(['font-mono', 'language-ts'])
    )
  })
})

describe('Typography aliases', () => {
  it('Headline is the heading variant, forwarding its props', async () => {
    const wrapper = await mountSuspended(Headline, {
      props: { level: 3, weight: 'font-light' },
      slots: { default: 'Title' },
    })
    expect(wrapper.element.tagName).toBe('H3')
    expect(wrapper.classes()).toContain('font-light')
  })

  it('QuoteBlock and CodeBlock keep their markup', async () => {
    const quote = await mountSuspended(QuoteBlock, { slots: { default: 'Quote' } })
    const code = await mountSuspended(CodeBlock, {
      props: { language: 'vue' },
      slots: { default: '<a />' },
    })
    expect(quote.element.tagName).toBe('BLOCKQUOTE')
    expect(quote.classes()).toContain('italic')
    expect(code.element.tagName).toBe('PRE')
    expect(code.find('code').classes()).toContain('language-vue')
  })
})
