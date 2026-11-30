<script setup lang="ts">
  /**
   * AutoGrid — as many equal columns as fit, each at least `min` wide (the
   * `repeat(auto-fill, minmax(min, 1fr))` pattern). No breakpoints: the container width decides.
   * `fit="fit"` uses auto-fit, so a short row stretches to fill instead of leaving empty tracks.
   * Columns never overflow a container narrower than `min`.
   */
  import { useLayoutAttrs, type Align } from '../composables/useLayoutAttrs'
  import type { AsProps, SpacingProps } from '../types/element'
  import type { Spacing } from '../types/tokens'

  const {
    as = 'div',
    min = '16rem',
    fit = 'fill',
    gap = 'md',
    align = undefined,
    ...spacing
  } = defineProps<
    AsProps &
      SpacingProps & {
        /** Minimum column width, any CSS length */
        min?: string
        fit?: 'fill' | 'fit'
        gap?: Spacing
        align?: Exclude<Align, 'baseline'>
      }
  >()

  const { style: layoutStyle } = useLayoutAttrs(() => ({ gap, align, ...spacing }))
  const style = computed(() => ({
    ...layoutStyle.value,
    display: 'grid',
    gridTemplateColumns: `repeat(auto-${fit}, minmax(min(${min}, 100%), 1fr))`,
  }))
</script>

<template>
  <component :is="as" class="auto-grid" :style>
    <slot />
  </component>
</template>
