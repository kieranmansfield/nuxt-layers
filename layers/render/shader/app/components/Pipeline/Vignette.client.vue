<script setup lang="ts">
  import { vec4, uv as screenUv } from 'three/tsl'
  // Screen-space overlay: reads raw uv(), not pipeline.uvNode, so UV stages don't move it

  import { vignette } from '../../shaders/common/grain'

  const {
    intensity = 0.5,
    smoothness = 0.5,
    order = 0,
  } = defineProps<{
    intensity?: number
    smoothness?: number
    order?: number
  }>()

  const intensityNode = useUniformProp(() => intensity)
  const smoothnessNode = useUniformProp(() => smoothness)

  useShaderStage((prev) => {
    const v = vignette(screenUv(), intensityNode, smoothnessNode)
    return vec4(prev.xyz.mul(v), prev.w)
  }, order)
</script>

<template>
  <slot />
</template>
