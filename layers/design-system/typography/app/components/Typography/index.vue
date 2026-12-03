<script lang="ts" setup>
  // Explicit import so Typography mounts under vitest's 'vue' project (no Nuxt auto-imports)
  // — same exemption as ElementTw.vue (eslint.config.mjs).
  import { computed } from 'vue'

  import { colorClass as toColorClass } from '../../composables/color'
  import {
    headingStepStyle,
    resolveTypography,
    typographyClasses,
  } from '../../composables/typography'
  import type { TypographyVariantProps } from '../../types/typography'

  /**
   * Text on the type scale. `variant` picks a named look (body, heading, display, lead, quote,
   * code, eyebrow, caption, label) whose defaults live in app.config `typographyLayer.variants`;
   * any style prop passed explicitly wins over the variant. No props default here, so
   * "not passed" stays distinguishable from a value.
   */
  const {
    variant = 'body',
    level = 1,
    language = undefined,
    as = undefined,
    weight = undefined,
    width = undefined,
    slant = undefined,
    leading = undefined,
    tracking = undefined,
    align = undefined,
    transform = undefined,
    color = undefined,
    size = undefined,
    step = undefined,
    font = undefined,
  } = defineProps<TypographyVariantProps>()

  const configVariants = useAppConfig().typographyLayer?.variants

  const resolved = computed(() =>
    resolveTypography(
      {
        variant,
        level,
        as,
        weight,
        width,
        slant,
        leading,
        tracking,
        align,
        transform,
        color,
        size,
        step,
        font,
      },
      configVariants
    )
  )
  const classes = computed(() => [
    typographyClasses(resolved.value),
    toColorClass(resolved.value.color, 'text'),
  ])
  const style = computed(() =>
    variant === 'heading' ? headingStepStyle(resolved.value, level) : undefined
  )
</script>

<template>
  <pre
    v-if="variant === 'code'"
    class="overflow-x-auto"
    :data-language="language"
  ><code :class="[classes, language ? `language-${language}` : '']"><slot /></code></pre>
  <ElementTw v-else :as="resolved.as" :component-props="{ class: classes, style }">
    <slot />
  </ElementTw>
</template>
