<script lang="ts" setup>
  import type { VNode } from 'vue'

  defineOptions({ inheritAttrs: false })

  type Tone = 'current' | 'primary' | 'muted' | 'highlighted'

  const {
    text,
    strokeWidth = 1.5,
    strokeColor,
    tone = 'current',
    fill = 'none',
    linejoin = 'round',
    as = 'div',
  } = defineProps<{
    /** Fallback when there is no slot text; `<TypographyTextStroke>Outline</…>` is preferred */
    text?: string
    strokeWidth?: number
    /** Any CSS colour; wins over `tone` */
    strokeColor?: string
    tone?: Tone
    fill?: string
    linejoin?: 'round' | 'miter' | 'bevel'
    as?: string
  }>()
  const slots = defineSlots<{ default?: () => VNode[] }>()

  const TONES: Record<Tone, string> = {
    current: 'currentColor',
    primary: 'var(--ui-primary)',
    muted: 'var(--ui-text-muted)',
    highlighted: 'var(--ui-text-highlighted)',
  }

  // SVG <text> takes a string, so the slot is flattened to its text
  const flatten = (nodes: VNode[] = []): string =>
    nodes
      .map((n) =>
        typeof n.children === 'string'
          ? n.children
          : Array.isArray(n.children)
            ? flatten(n.children as VNode[])
            : ''
      )
      .join('')

  // Called from the template, so the slot is read during render (not in a computed)
  const content = () => flatten(slots.default?.()).trim() || text || ''
  const stroke = computed(() => strokeColor ?? TONES[tone])
  const id = useId()
  const contrast = usePreferredContrast()

  const effectiveStrokeWidth = computed(() =>
    contrast.value === 'more' ? strokeWidth * 1.5 : strokeWidth
  )
</script>

<template>
  <component
    :is="as"
    class="text-stroke inline-grid leading-none *:[grid-area:1/1]"
    :aria-labelledby="`stroke-text-${id}`"
    v-bind="$attrs"
  >
    <!-- Sizer: transparent text for natural sizing + selectable -->
    <span class="text-stroke-sizer whitespace-nowrap text-transparent" aria-hidden="true">{{
      content()
    }}</span>

    <!-- Visual SVG stroke -->
    <svg
      aria-hidden="true"
      role="img"
      focusable="false"
      class="text-stroke-svg pointer-events-none overflow-visible"
      width="100%"
      height="100%"
    >
      <!-- Outline mode: mask clips stroke to outside glyph only -->
      <defs v-if="fill === 'none'">
        <mask :id="`stroke-mask-${id}`">
          <rect x="-9999" y="-9999" width="99999" height="99999" fill="white" />
          <text x="0" y="0" dominant-baseline="text-before-edge" fill="black" style="font: inherit">
            {{ content() }}
          </text>
        </mask>
      </defs>

      <text
        v-if="fill === 'none'"
        x="0"
        y="0"
        dominant-baseline="text-before-edge"
        fill="none"
        :stroke="stroke"
        :stroke-width="effectiveStrokeWidth * 2"
        :stroke-linejoin="linejoin"
        vector-effect="non-scaling-stroke"
        :mask="`url(#stroke-mask-${id})`"
        style="font: inherit"
      >
        {{ content() }}
      </text>

      <!-- Fill+stroke mode: paint-order renders stroke behind fill -->
      <text
        v-else
        x="0"
        y="0"
        dominant-baseline="text-before-edge"
        :fill
        :stroke="stroke"
        :stroke-width="effectiveStrokeWidth"
        :stroke-linejoin="linejoin"
        vector-effect="non-scaling-stroke"
        paint-order="stroke"
        style="font: inherit"
      >
        {{ content() }}
      </text>
    </svg>

    <!-- Accessible label for screen readers -->
    <span :id="`stroke-text-${id}`" class="sr-only">{{ content() }}</span>
  </component>
</template>

<style scoped>
  @media (forced-colors: active) {
    .text-stroke-sizer {
      visibility: visible;
      color: CanvasText;
    }

    .text-stroke-svg {
      display: none;
    }
  }
</style>
