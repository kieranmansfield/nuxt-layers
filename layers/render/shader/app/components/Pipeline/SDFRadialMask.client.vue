<script setup lang="ts">
  import { float, vec4, uv as screenUv } from 'three/tsl'
  // Screen-space overlay: reads raw uv(), not pipeline.uvNode, so UV stages don't move it

  const {
    scale = 1.5,
    softness = 0.2,
    order = 0,
  } = defineProps<{
    /** Scale factor for the radial distance — larger = tighter mask */
    scale?: number
    /** Softness of the mask edge */
    softness?: number
    order?: number
  }>()

  const scaleNode = useUniformProp(() => scale)
  const softnessNode = useUniformProp(() => softness)

  useShaderStage((prev) => {
    const uvCurrent = screenUv()
    const dist = uvCurrent.sub(0.5).mul(scaleNode).length()
    const mask = float(1).sub(dist).sub(softnessNode).max(0).div(float(1).sub(softnessNode))
    return vec4(prev.xyz, prev.w.mul(mask))
  }, order)
</script>

<template>
  <slot />
</template>
