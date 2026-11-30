<script setup lang="ts">
  import { TresCanvas, type TresContext } from '@tresjs/core'
  // Not prefixed `Tres*`: Tres's isCustomElement would compile that tag to a plain element
  import { TresCanvas as WebGPUCanvas } from '@tresjs/core/webgpu'
  import {
    ACESFilmicToneMapping,
    CineonToneMapping,
    LinearToneMapping,
    ReinhardToneMapping,
    SRGBColorSpace,
    type ToneMapping,
  } from 'three'

  const {
    clearColor = '#000000',
    toneMapping = 'aces',
    outputColorSpace = 'srgb',
    shadows = false,
    antialias = true,
    alpha = false,
    preserveDrawingBuffer = false,
    powerPreference = 'high-performance',
    windowSize = true,
    webgpu = false,
  } = defineProps<{
    clearColor?: string
    toneMapping?: 'aces' | 'reinhard' | 'cineon' | 'linear'
    outputColorSpace?: 'srgb' | 'linear'
    shadows?: boolean
    antialias?: boolean
    alpha?: boolean
    preserveDrawingBuffer?: boolean
    powerPreference?: 'default' | 'high-performance' | 'low-power'
    windowSize?: boolean
    /**
     * Use the WebGPU `TresCanvas` from `@tresjs/core/webgpu` (required for node materials / TSL
     * shaders and the `@tresjs/post-processing/webgpu` composer). Render client-only.
     */
    webgpu?: boolean
  }>()

  const emit = defineEmits<{
    ready: [context: TresContext]
    /** No renderer could start (a `TresRendererError` from the WebGPU canvas). */
    error: [error: Error]
  }>()

  const config = useAppConfig()
  const shaderConfig = (config.shader || {}) as {
    toneMapping?: string
    maxPixelRatio?: number
  }

  const toneMappingMap: Record<string, ToneMapping> = {
    aces: ACESFilmicToneMapping,
    reinhard: ReinhardToneMapping,
    cineon: CineonToneMapping,
    linear: LinearToneMapping,
  }

  const resolvedToneMapping = computed(() => {
    const key = toneMapping || shaderConfig.toneMapping || 'aces'
    return toneMappingMap[key] ?? ACESFilmicToneMapping
  })

  const resolvedColorSpace = computed(() => {
    return outputColorSpace === 'srgb' ? SRGBColorSpace : 'srgb-linear'
  })

  // A [min, max] range makes Tres clamp the live devicePixelRatio, so browser zoom (which changes
  // it) resizes the drawing buffer. A plain number freezes it at mount: zooming out then multiplies
  // the larger CSS size by the stale ratio and overruns WebGPU's 8192px texture limit.
  const dprRange: [number, number] = [0, shaderConfig.maxPixelRatio ?? 2]

  const rendererError = shallowRef<Error | null>(null)

  function onReady(context: TresContext) {
    emit('ready', context)
  }

  function onError(error: Error) {
    rendererError.value = error
    emit('error', error)
  }
</script>

<template>
  <div v-if="rendererError" class="shader-canvas shader-canvas--error" role="alert">
    <slot name="fallback" :error="rendererError">
      <p>Graphics unavailable: {{ rendererError.message }}</p>
    </slot>
  </div>
  <WebGPUCanvas
    v-else-if="webgpu"
    :clear-color
    :tone-mapping="resolvedToneMapping"
    :output-color-space="resolvedColorSpace"
    :shadows
    :antialias
    :alpha
    :preserve-drawing-buffer
    :power-preference
    :window-size
    :dpr="dprRange"
    class="shader-canvas"
    @ready="onReady"
    @error="onError"
  >
    <slot />
  </WebGPUCanvas>
  <TresCanvas
    v-else
    :clear-color
    :tone-mapping="resolvedToneMapping"
    :output-color-space="resolvedColorSpace"
    :shadows
    :antialias
    :alpha
    :preserve-drawing-buffer
    :power-preference
    :window-size
    :dpr="dprRange"
    class="shader-canvas"
    @ready="onReady"
  >
    <slot />
  </TresCanvas>
</template>

<style scoped>
  .shader-canvas {
    width: 100%;
    height: 100%;
  }

  .shader-canvas--error {
    display: grid;
    place-items: center;
    padding: 1rem;
    text-align: center;
    opacity: 0.7;
  }
</style>
