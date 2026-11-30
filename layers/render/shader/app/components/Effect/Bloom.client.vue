<script setup lang="ts">
  // HDR stage: sees linear scene colours above 1, before tone mapping
  import { Bloom } from '@tresjs/post-processing/webgpu'

  const {
    strength = 1,
    radius = 0,
    threshold = 0,
    smoothWidth = 0.01,
  } = defineProps<{
    /** Glow strength. 0 turns the effect off without recompiling. */
    strength?: number
    /** How far the glow spreads, 0–1 */
    radius?: number
    /** Luminance above which a pixel glows */
    threshold?: number
    /** Soft transition width above `threshold`. Keep above 0. */
    smoothWidth?: number
  }>()
</script>

<template>
  <Bloom :strength :radius :threshold :smooth-width />
</template>
