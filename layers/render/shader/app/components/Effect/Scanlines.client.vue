<script lang="ts">
  // Scene-level port of Pipeline/Scanlines: same `scanlines` helper, applied to the whole
  // tone-mapped frame instead of one material's colour graph.
  import { defineEffect } from '@tresjs/post-processing/webgpu'
  import { screenUV, time, vec4 } from 'three/tsl'

  import { scanlines } from '../../shaders/common/grain'
  import type { TSLNode } from '../../shaders/types'

  const ScanlinesEffect = defineEffect({
    name: 'Scanlines',
    stage: 'ldr',
    props: { density: 400, intensity: 0.25, scrollSpeed: 0 },
    create: (input, { uniforms }) => {
      const color = input as TSLNode
      const offset = time.mul(uniforms.scrollSpeed)
      const factor = scanlines(screenUV, uniforms.density, uniforms.intensity, offset)
      return vec4(color.rgb.mul(factor), color.a)
    },
  })
</script>

<script setup lang="ts">
  const {
    density = 400,
    intensity = 0.25,
    scrollSpeed = 0,
  } = defineProps<{
    /** Number of scanlines across the screen */
    density?: number
    /** Line darkness: 0 = invisible (effect off), 1 = full black */
    intensity?: number
    /** Line scroll speed, lines/second */
    scrollSpeed?: number
  }>()
</script>

<template>
  <ScanlinesEffect :density :intensity :scroll-speed />
</template>
