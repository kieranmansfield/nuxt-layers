<script setup lang="ts">
  import type { GradientConfig } from '../../types/gradient'

  // One component for every gradient surface (v7 merged GradientBackground and GradientText):
  // `target` picks whether the gradient fills the box, is clipped to the text, or paints the
  // border. A border needs the gradient as a variable: an inline background-image would
  // replace the fill layer that hides it behind the content.
  const {
    preset = undefined,
    config = undefined,
    target = 'background',
    as = undefined,
  } = defineProps<{
    preset?: string
    config?: GradientConfig
    target?: 'background' | 'text' | 'border'
    /** Defaults to `div` for a background or border and `span` for text. */
    as?: string
  }>()

  const { style } = useGradient(computed(() => preset ?? config ?? 'brand'))

  const element = computed(() => as ?? (target === 'text' ? 'span' : 'div'))
  const TARGET_CLASS = {
    background: '',
    text: 'gradient-text inline-block',
    border: 'gradient-border',
  }
  const rootStyle = computed(() =>
    target === 'border' ? { '--gradient-image': style.value.backgroundImage } : style.value
  )
</script>

<template>
  <ElementTw :as="element" :component-props="{ style: rootStyle, class: TARGET_CLASS[target] }">
    <slot />
  </ElementTw>
</template>
