import { describe, expect, it } from 'vite-plus/test'

import { headingStepStyle, resolveTypography, typographyClasses } from './typography'

const classesOf = (props: Parameters<typeof resolveTypography>[0]) =>
  typographyClasses(resolveTypography(props)).split(' ')

describe('resolveTypography', () => {
  it('renders body copy as a p with no size, so it inherits the body step', () => {
    const r = resolveTypography({})
    expect(r.as).toBe('p')
    expect(r.size).toBeUndefined()
    expect(r.step).toBeUndefined()
  })

  it('takes the variant defaults, and lets an explicit prop win', () => {
    expect(resolveTypography({ variant: 'quote' })).toMatchObject({
      as: 'blockquote',
      slant: 'italic',
    })
    expect(resolveTypography({ variant: 'quote', slant: 'normal' }).slant).toBe('normal')
    expect(classesOf({ variant: 'eyebrow' })).toEqual(
      expect.arrayContaining(['font-semibold', 'tracking-widest', 'uppercase', 'text-step-sm'])
    )
  })

  it('applies app.config variant overrides over the shipped defaults', () => {
    const r = resolveTypography({ variant: 'lead' }, { lead: { step: 3 } })
    expect(r.step).toBe(3)
    expect(r.leading).toBe('leading-relaxed')
  })

  it('derives the heading tag from level unless as is given', () => {
    expect(resolveTypography({ variant: 'heading', level: 3 }).as).toBe('h3')
    expect(resolveTypography({ variant: 'heading', level: 3, as: 'p' }).as).toBe('p')
  })
})

describe('headingStepStyle', () => {
  const style = (props: Parameters<typeof resolveTypography>[0]) =>
    headingStepStyle(resolveTypography({ variant: 'heading', ...props }), props.level)

  it('steps each level down from the display step by default', () => {
    expect(style({ level: 1 })).toEqual({ '--step': 'var(--step-display)' })
    expect(style({ level: 6 })).toEqual({ '--step': 'calc(var(--step-display) - 5)' })
    expect(
      classesOf({ variant: 'heading', level: 2 }).some((c) => c.startsWith('text-step-'))
    ).toBe(false)
  })

  it('drops the default step when a size or step is given, and step beats size', () => {
    expect(style({ level: 2, size: 'sm' })).toBeUndefined()
    expect(classesOf({ variant: 'heading', size: 'sm', step: 5 })).toContain('text-step-5')
    expect(classesOf({ variant: 'heading', size: 'sm', step: 5 })).not.toContain('text-sm')
  })

  it('leaves line height to the step unless leading is given', () => {
    expect(classesOf({ variant: 'heading' }).some((c) => c.startsWith('leading-'))).toBe(false)
    expect(classesOf({ variant: 'heading', leading: 'leading-tight' })).toContain('leading-tight')
  })
})
