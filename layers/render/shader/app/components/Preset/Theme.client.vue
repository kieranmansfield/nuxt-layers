<script setup lang="ts">
  import {
    createThemeAuroraColorNode,
    createThemeBubbleColorNode,
    createThemeFlowColorNode,
    createThemeGradientColorNode,
    createThemeLavaLampColorNode,
    createThemePlasmaColorNode,
    createThemeWaveColorNode,
  } from '#layers/shader/app/composables/useAmbientMaterials'
  import type { TSLNode } from '#layers/shader/app/types/tsl'

  import { THEME_PRESET_DEFAULTS, type ThemePresetProps } from '../../composables/useThemePreset'

  /**
   * One theme-coloured look, picked by `variant` (v7 merged the seven ThemeX preset
   * components). `variant` is read once, when the node graph is built: to switch looks at
   * runtime, give the component a `:key` so it rebuilds. Colours, speed and intensity update
   * live via uniforms.
   */
  type ThemeVariant = 'aurora' | 'bubble' | 'flow' | 'gradient' | 'lava-lamp' | 'plasma' | 'wave'

  // eslint-disable-next-line vue/define-props-destructuring, vue/no-unused-properties -- useThemePreset reads the whole reactive props object
  const props = withDefaults(defineProps<ThemePresetProps & { variant?: ThemeVariant }>(), {
    ...THEME_PRESET_DEFAULTS,
    variant: 'gradient',
  })

  const emit = defineEmits<{
    node: [colorNode: TSLNode]
  }>()

  const VARIANTS = {
    aurora: createThemeAuroraColorNode,
    bubble: createThemeBubbleColorNode,
    flow: createThemeFlowColorNode,
    gradient: createThemeGradientColorNode,
    'lava-lamp': createThemeLavaLampColorNode,
    plasma: createThemePlasmaColorNode,
    wave: createThemeWaveColorNode,
  } satisfies Record<ThemeVariant, unknown>

  const { uniforms, colorNode } = useThemePreset(VARIANTS[props.variant], props)

  emit('node', colorNode)
  defineExpose({ uniforms, colorNode })
</script>

<template>
  <slot />
</template>
