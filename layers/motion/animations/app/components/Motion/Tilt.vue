<script setup lang="ts">
  import {
    type MotionIntensity,
    resolveIntensity,
    resolveSpring,
    type SpringPreset,
  } from '../../utils/spring'

  const {
    maxTilt = undefined,
    perspective = 800,
    damping = undefined,
    stiffness = undefined,
    spring = undefined,
    intensity = 'base',
  } = defineProps<{
    maxTilt?: number
    perspective?: number
    damping?: number
    stiffness?: number
    /** Scales the default stiffness/damping; explicit values win */
    spring?: SpringPreset
    /** Scales the default maxTilt; an explicit maxTilt wins */
    intensity?: MotionIntensity
  }>()

  const springs = (
    useAppConfig() as { animationsLayer?: { springs?: Parameters<typeof resolveSpring>[2] } }
  ).animationsLayer?.springs
  const el = useTemplateRef<HTMLElement>('el')
  useTiltEffect(el, () => ({
    maxTilt: resolveIntensity(15, maxTilt, intensity),
    perspective,
    ...resolveSpring({ stiffness: 250, damping: 40 }, { spring, stiffness, damping }, springs),
  }))
</script>

<template>
  <div ref="el" class="will-change-transform" style="transform-style: preserve-3d">
    <slot />
  </div>
</template>
