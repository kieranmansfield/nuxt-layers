import { computed, toValue, type MaybeRefOrGetter } from 'vue'

import type {
  FontFamily,
  FontLeading,
  FontSize,
  FontSlant,
  FontTracking,
  FontWeight,
  FontWidth,
  TextAlign,
  TextTransform,
  TypeStep,
  TypographyProps,
  TypographyTag,
  TypographyVariant,
  TypographyVariantDefaults,
  TypographyVariantProps,
} from '../types/typography'

type AxisValue = string | number | undefined

function normalizeAxis(
  value: AxisValue,
  options: {
    prefix?: string
    fallback?: string
    numericFormatter?: (value: number) => string
  } = {}
) {
  const { prefix = '', fallback = '', numericFormatter } = options

  return typeof value === 'number'
    ? (numericFormatter?.(value) ?? (prefix ? `${prefix}-[${value}]` : `[${value}]`))
    : (value ?? fallback)
}

function getSizeClass(size: FontSize | undefined): string {
  if (!size) return ''
  return typeof size === 'number' ? `text-[${size}]` : `text-${size}`
}

// Literal map, not template-literal interpolation — Tailwind's content scanner
// looks for complete class-name strings in source, so `text-step-${x}` is
// invisible to it and silently drops the utility. Kept in sync with
// typography.css's @utility list by typography.test.ts.
export const TYPE_STEP_CLASSES: Record<TypeStep, string> = {
  sm: 'text-step-sm',
  0: 'text-step-0',
  1: 'text-step-1',
  2: 'text-step-2',
  3: 'text-step-3',
  4: 'text-step-4',
  5: 'text-step-5',
  6: 'text-step-6',
  7: 'text-step-7',
  8: 'text-step-8',
  9: 'text-step-9',
  10: 'text-step-10',
  11: 'text-step-11',
  12: 'text-step-12',
  display: 'text-step-display',
}

export type TypographyClassInput = {
  weight?: FontWeight
  slant?: FontSlant
  width?: FontWidth
  leading?: FontLeading
  tracking?: FontTracking
  align?: TextAlign
  transform?: TextTransform
  size?: FontSize
  step?: TypeStep
  font?: FontFamily
}

/**
 * Typography props → one class string. Pure, so callers that build classes for many items
 * (TypographyRepeatText's rows) can call it directly instead of creating a computed per item.
 */
export function typographyClasses(p: TypographyClassInput): string {
  return [
    p.font ? `font-${p.font}` : '',

    normalizeAxis(p.weight, {
      prefix: 'font',
      fallback: 'font-normal',
    }),

    normalizeAxis(p.width, {
      numericFormatter: (v) => `font-stretch-[${v}%]`,
    }),

    normalizeAxis(p.slant, {
      fallback: 'not-italic',
    }),

    // No fallback: a leading-* class sorts after text-step-* and would override the step's
    // line height, so only emit one when asked.
    normalizeAxis(p.leading, { prefix: 'leading' }),

    normalizeAxis(p.tracking, {
      prefix: 'tracking',
      fallback: 'tracking-normal',
    }),

    // step is the parallel modular-scale namespace (see typography.css) — takes
    // precedence over size when both are set, rather than emitting two
    // conflicting font-size utilities. Checked against undefined: step 0 is valid.
    p.step === undefined ? getSizeClass(p.size) : TYPE_STEP_CLASSES[p.step],

    p.align ? `text-${p.align}` : '',

    p.transform && p.transform !== 'none' ? p.transform : '',
  ]
    .filter(Boolean)
    .join(' ')
}

export function useTypography(props: MaybeRefOrGetter<TypographyClassInput>) {
  return { classes: computed(() => typographyClasses(toValue(props))) }
}

/** What every variant starts from: plain body copy. */
const TYPOGRAPHY_BASE = {
  weight: 'font-normal',
  width: 'font-stretch-normal',
  slant: 'normal',
  tracking: 'tracking-normal',
  align: 'left',
  transform: 'none',
} as const satisfies TypographyProps

/**
 * Variant defaults, also the app.config `typographyLayer.variants` defaults. heading has no
 * `as`: its tag comes from `level`. Its step is left unset so the level picks one.
 */
export const TYPOGRAPHY_VARIANTS: Record<TypographyVariant, TypographyVariantDefaults> = {
  body: { as: 'p' },
  heading: { weight: 'font-bold', tracking: 'tracking-tight' },
  display: {
    as: 'p',
    font: 'display',
    weight: 'font-black',
    step: 'display',
    leading: 'leading-none',
    tracking: 'tracking-tight',
  },
  lead: { as: 'p', step: 2, leading: 'leading-relaxed' },
  quote: { as: 'blockquote', slant: 'italic', leading: 'leading-normal' },
  code: { as: 'pre', font: 'mono', leading: 'leading-normal', color: 'default' },
  eyebrow: {
    as: 'span',
    weight: 'font-semibold',
    tracking: 'tracking-widest',
    transform: 'uppercase',
    step: 'sm',
  },
  caption: { as: 'p', step: 'sm' },
  label: { as: 'span', weight: 'font-medium', step: 'sm' },
}

const STYLE_KEYS = [
  'weight',
  'width',
  'slant',
  'leading',
  'tracking',
  'align',
  'transform',
  'color',
  'size',
  'step',
  'font',
] as const satisfies ReadonlyArray<keyof TypographyProps>

export type ResolvedTypography = Omit<TypographyProps, 'as'> & { as: TypographyTag }

/**
 * Base defaults ← variant defaults (app.config overrides first) ← explicitly passed props.
 * Pure, so the merge order is testable without mounting.
 */
export function resolveTypography(
  props: { [K in keyof TypographyVariantProps]?: TypographyVariantProps[K] | undefined },
  configVariants: Partial<Record<TypographyVariant, TypographyVariantDefaults>> = {}
): ResolvedTypography {
  const variant = props.variant ?? 'body'
  const defaults = { ...TYPOGRAPHY_VARIANTS[variant], ...configVariants[variant] }
  const out: ResolvedTypography = { ...TYPOGRAPHY_BASE, as: 'p' }
  for (const key of STYLE_KEYS) {
    const value = props[key] ?? defaults[key] ?? out[key]
    if (value !== undefined) Object.assign(out, { [key]: value })
  }
  const headingTag = variant === 'heading' ? (`h${props.level ?? 1}` as const) : undefined
  out.as = props.as ?? headingTag ?? defaults.as ?? 'p'
  return out
}

/**
 * Headings sit one scale step per level below the fluid display step (h1 51 → 97px, h2
 * 40 → 77px …), set as --step so typography.css's h1–h6 rules size them. Only when neither
 * step nor size resolved; an explicit step beats size.
 */
export function headingStepStyle(resolved: ResolvedTypography, level = 1) {
  if (resolved.step !== undefined || resolved.size !== undefined) return undefined
  const below = level - 1
  return { '--step': below ? `calc(var(--step-display) - ${below})` : 'var(--step-display)' }
}

/** Drops undefined entries, so an alias can forward its props without unsetting defaults. */
export function definedProps<T extends object>(props: T): Partial<T> {
  return Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined)) as Partial<T>
}
