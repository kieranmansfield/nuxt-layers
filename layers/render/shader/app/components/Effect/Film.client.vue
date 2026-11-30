<script setup lang="ts">
  // LDR stage: three's animated film grain, after tone mapping
  import { Film } from '@tresjs/post-processing/webgpu'

  const { intensity = 1 } = defineProps<{
    /** Mix between input and grained colour, 0–1. 0 turns the effect off. */
    intensity?: number
  }>()
</script>

<template>
  <Film :intensity />
</template>
