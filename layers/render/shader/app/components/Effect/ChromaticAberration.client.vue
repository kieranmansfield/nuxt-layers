<script setup lang="ts">
  // HDR stage: splits colour channels towards the screen edges
  import { ChromaticAberration } from '@tresjs/post-processing/webgpu'

  const {
    strength = 1,
    center = [0.5, 0.5],
    scale = 1.1,
  } = defineProps<{
    /** Channel split strength. 0 turns the effect off without recompiling. */
    strength?: number
    /** Effect centre in screen UV, [0, 0] to [1, 1] */
    center?: [number, number]
    /** Scale step between colour channels */
    scale?: number
  }>()
</script>

<template>
  <ChromaticAberration :strength :center :scale />
</template>
