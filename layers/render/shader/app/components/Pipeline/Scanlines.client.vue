<script setup lang="ts">
  import { time, vec4, uv as screenUv } from 'three/tsl'
  // Screen-space overlay: reads raw uv(), not pipeline.uvNode, so UV stages don't move it

  import { scanlines } from '../../shaders/common/grain'

  const {
    density = 400,
    intensity = 0.25,
    scrollSpeed = 0,
    order = 0,
  } = defineProps<{
    /** Number of scanlines across the screen */
    density?: number
    /** Darkness of the lines: 0 = invisible, 1 = full black */
    intensity?: number
    /** Animate the lines — speed in lines/second */
    scrollSpeed?: number
    order?: number
  }>()

  const densityNode = useUniformProp(() => density)
  const intensityNode = useUniformProp(() => intensity)
  const scrollSpeedNode = useUniformProp(() => scrollSpeed)

  useShaderStage((prev) => {
    const uvCurrent = screenUv()
    const offset = time.mul(scrollSpeedNode)
    const factor = scanlines(uvCurrent, densityNode, intensityNode, offset)
    return vec4(prev.xyz.mul(factor), prev.w)
  }, order)
</script>

<template>
  <slot />
</template>
