<script setup lang="ts">
  import {
    createAuroraColorNode,
    createFlowColorNode,
    createGradientMeshColorNode,
    createNebulaColorNode,
    createOceanColorNode,
    type AmbientUniforms,
  } from '#layers/shader/app/composables/useAmbientMaterials'
  import type { TSLNode } from '#layers/shader/app/types/tsl'

  import {
    AMBIENT_PRESET_DEFAULTS,
    type AmbientPresetProps,
    useAmbientPreset,
  } from '../../composables/useAmbientPreset'

  /**
   * One ambient look, picked by `variant` (v7 merged the five per-look preset components).
   * `variant` is read once, when the node graph is built: to switch looks at runtime, give
   * the component a `:key` so it rebuilds. speed/intensity/mouse update live via uniforms.
   */
  type AmbientVariant = 'aurora' | 'flow' | 'gradient-mesh' | 'nebula' | 'ocean'

  // eslint-disable-next-line vue/define-props-destructuring, vue/no-unused-properties -- useAmbientPreset reads the whole reactive props object
  const props = withDefaults(defineProps<AmbientPresetProps & { variant?: AmbientVariant }>(), {
    ...AMBIENT_PRESET_DEFAULTS,
    variant: 'aurora',
  })

  const emit = defineEmits<{
    node: [colorNode: TSLNode]
  }>()

  const VARIANTS: Record<
    AmbientVariant,
    { colorNode: (uniforms: AmbientUniforms) => TSLNode; mouseStrength: number }
  > = {
    aurora: { colorNode: createAuroraColorNode, mouseStrength: 0.5 },
    flow: { colorNode: createFlowColorNode, mouseStrength: 0.5 },
    'gradient-mesh': { colorNode: createGradientMeshColorNode, mouseStrength: 0.3 },
    nebula: { colorNode: createNebulaColorNode, mouseStrength: 0.3 },
    ocean: { colorNode: createOceanColorNode, mouseStrength: 0.5 },
  }

  const look = VARIANTS[props.variant]
  const { uniforms, colorNode } = useAmbientPreset(look.colorNode, props, look.mouseStrength)

  emit('node', colorNode)
  defineExpose({ uniforms, colorNode })
</script>

<template>
  <slot />
</template>
