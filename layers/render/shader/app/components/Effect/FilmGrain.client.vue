<script lang="ts">
  // fallow-ignore-file code-duplication
  // Scene-level port of Pipeline/FilmGrain (the 'sub' blend): same two-pass hash, but applied to
  // the whole tone-mapped frame instead of one material's colour graph.
  import { defineEffect } from '@tresjs/post-processing/webgpu'
  import { clamp, float, screenUV, time, vec2, vec4 } from 'three/tsl'

  import type { TSLNode } from '../../shaders/types'

  const FilmGrainEffect = defineEffect({
    name: 'FilmGrain',
    stage: 'ldr',
    props: { intensity: 0.06, opacity: 1, size: 1, fps: 24 },
    create: (input, { uniforms }) => {
      const color = input as TSLNode
      const t = time.mul(uniforms.fps).floor().div(uniforms.fps)
      const p = screenUV.mul(uniforms.size).add(t)
      const h1 = p.dot(vec2(127.1, 311.7)).sin().mul(43758.5453).fract()
      const h2 = p.add(t.mul(0.3)).dot(vec2(269.5, 183.3)).sin().mul(43758.5453).fract()
      const raw = vec2(h1, h2).length().mul(float(Math.SQRT1_2))
      const grained = color.rgb.sub(raw.mul(uniforms.intensity).mul(uniforms.opacity))
      return vec4(clamp(grained, 0, 1), color.a)
    },
  })
</script>

<script setup lang="ts">
  const {
    intensity = 0.06,
    opacity = 1,
    size = 1,
    fps = 24,
  } = defineProps<{
    /** Grain amplitude. 0 turns the effect off without recompiling. */
    intensity?: number
    /** How strongly grain mixes into the frame */
    opacity?: number
    /** UV scale — higher = finer grain */
    size?: number
    /** Grain refresh rate */
    fps?: number
  }>()
</script>

<template>
  <FilmGrainEffect :intensity :opacity :size :fps />
</template>
