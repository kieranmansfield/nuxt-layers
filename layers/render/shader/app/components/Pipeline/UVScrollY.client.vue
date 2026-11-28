<script setup lang="ts">
  import { time, vec2 } from 'three/tsl'

  const { speed = 0.1, order = 0 } = defineProps<{
    /** Scroll speed (UV units per second, positive = up) */
    speed?: number
    order?: number
  }>()

  const speedNode = useUniformProp(() => speed)

  // No fract(): wrapping makes a seam in any source that doesn't tile at UV 1.0
  useShaderStage((uvIn) => vec2(uvIn.x, uvIn.y.add(time.mul(speedNode))), order, 'uv')
</script>

<template>
  <slot />
</template>
