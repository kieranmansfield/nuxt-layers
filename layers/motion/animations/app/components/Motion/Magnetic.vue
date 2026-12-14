<script setup lang="ts">
  import {
    type MotionIntensity,
    resolveIntensity,
    resolveSpring,
    type SpringPreset,
  } from '../../utils/spring'

  const {
    strength = undefined,
    radius = 100,
    damping = undefined,
    stiffness = undefined,
    spring = undefined,
    intensity = 'base',
  } = defineProps<{
    strength?: number
    radius?: number
    damping?: number
    stiffness?: number
    /** Scales the default stiffness/damping; explicit values win */
    spring?: SpringPreset
    /** Scales the default strength; an explicit strength wins */
    intensity?: MotionIntensity
  }>()

  const springs = (
    useAppConfig() as { animationsLayer?: { springs?: Parameters<typeof resolveSpring>[2] } }
  ).animationsLayer?.springs
  const el = useTemplateRef<HTMLElement>('el')
  const { isActive } = useMagneticElement(el, () => ({
    strength: resolveIntensity(0.3, strength, intensity),
    radius,
    ...resolveSpring({ stiffness: 300, damping: 30 }, { spring, stiffness, damping }, springs),
  }))
</script>

<template>
  <div ref="el" class="will-change-transform">
    <slot :is-active />
  </div>
</template>
