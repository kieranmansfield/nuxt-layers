<script setup lang="ts">
  // WebGPU/TSL composer — needs <ShaderCanvas webgpu>. Effects run HDR stage first (Bloom,
  // ChromaticAberration, DepthOfField), then tone mapping, then LDR (FXAA, SMAA, Film, FilmGrain,
  // Scanlines), whatever their slot order.
  import { EffectComposer } from '@tresjs/post-processing/webgpu'

  const { enabled = true } = defineProps<{
    /** `false` renders the scene without effects. Toggling never recompiles the scene shader. */
    enabled?: boolean
  }>()
</script>

<template>
  <EffectComposer :enabled>
    <slot />
  </EffectComposer>
</template>
