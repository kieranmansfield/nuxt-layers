<script setup lang="ts">
  // HDR stage: reads the scene pass depth. Distances are in world units.
  import { DepthOfField } from '@tresjs/post-processing/webgpu'

  const {
    focusDistance = 1,
    focalLength = 1,
    bokehScale = 1,
  } = defineProps<{
    /** Camera → focal plane distance, world units */
    focusDistance?: number
    /** Distance from the focal plane before fully out of focus, world units */
    focalLength?: number
    /** Bokeh size. 0 turns the blur off without recompiling. */
    bokehScale?: number
  }>()
</script>

<template>
  <DepthOfField :focus-distance :focal-length :bokeh-scale />
</template>
