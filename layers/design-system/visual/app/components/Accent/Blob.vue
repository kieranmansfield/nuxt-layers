<script setup lang="ts">
  import type { AccentBlobColor, BlobBlur } from '../../types/accent'

  const {
    x,
    y,
    diameter = '40rem',
    blur = '3xl',
    opacity = 25,
    color = 'primary',
    shade = 500,
    customColor = undefined,
  } = defineProps<{
    x: number
    y: number
    /** CSS length for the blob's width and height */
    diameter?: string
    blur?: BlobBlur
    opacity?: number
    color?: AccentBlobColor
    shade?: 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950
    customColor?: string
  }>()

  const { style } = useAccentBlob(() => ({
    x,
    y,
    diameter,
    blur,
    opacity,
    color,
    shade,
    customColor,
  }))
</script>

<template>
  <ElementTw :component-props="{ style, class: 'accent-blob', 'aria-hidden': true }" />
</template>
