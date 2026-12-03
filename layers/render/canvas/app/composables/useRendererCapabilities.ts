import type { WebGLRenderer } from 'three'
import type { WebGPURenderer } from 'three/webgpu'

import {
  QUALITY_PRESETS,
  type QualityLevel,
  type RendererCapabilities,
} from '#layers/canvas/types/renderer'

/**
 * Detect and expose renderer capabilities
 */
export function useRendererCapabilities() {
  const capabilities = ref<RendererCapabilities | null>(null)
  const isReady = ref(false)

  function detectFromRenderer(renderer: WebGPURenderer | WebGLRenderer) {
    // WebGPURenderer has no WebGL `capabilities`; it may still be running on its WebGL2 fallback
    // backend, which only `backend.isWebGPUBackend` tells apart (the check the TresJS docs use).
    if (!('capabilities' in renderer)) {
      const isWebGPU = 'isWebGPUBackend' in renderer.backend
      capabilities.value = {
        backend: isWebGPU ? 'webgpu' : 'webgl',
        maxTextureSize: 16384,
        maxTextures: 16,
        maxVertexUniforms: 256,
        maxFragmentUniforms: 256,
        floatTextures: true,
        anisotropy: 16,
        precision: 'highp',
        devicePixelRatio: renderer.getPixelRatio?.() ?? 1,
        isWebGPU,
      }
      isReady.value = true
      return
    }

    const glCaps = renderer.capabilities

    capabilities.value = {
      backend: 'webgl',
      maxTextureSize: glCaps.maxTextureSize,
      maxTextures: glCaps.maxTextures,
      maxVertexUniforms: glCaps.maxVertexUniforms,
      maxFragmentUniforms: glCaps.maxFragmentUniforms,
      floatTextures: glCaps.isWebGL2 || false,
      anisotropy: glCaps.getMaxAnisotropy(),
      precision: glCaps.precision as 'lowp' | 'mediump' | 'highp',
      devicePixelRatio: renderer.getPixelRatio(),
      isWebGPU: false,
    }

    isReady.value = true
  }

  const isWebGPU = computed(() => capabilities.value?.isWebGPU ?? false)
  const backend = computed(() => capabilities.value?.backend ?? 'webgl')
  const maxTextureSize = computed(() => capabilities.value?.maxTextureSize ?? 0)

  return {
    capabilities: readonly(capabilities),
    isReady: readonly(isReady),
    isWebGPU,
    backend,
    maxTextureSize,
    detectFromRenderer,
  }
}

/**
 * Check browser WebGPU support
 */
export async function checkWebGPUSupport(): Promise<boolean> {
  if (!('gpu' in navigator)) {
    return false
  }

  try {
    const gpu = (navigator as Navigator & { gpu: { requestAdapter: () => Promise<unknown> } }).gpu
    const adapter = await gpu.requestAdapter()
    return adapter !== null
  } catch {
    return false
  }
}

/**
 * Auto-detect optimal quality based on device
 */
export function useAutoQuality() {
  const quality = ref<QualityLevel>('high')
  const settings = computed(() => QUALITY_PRESETS[quality.value])

  onMounted(() => {
    // Check device pixel ratio
    const dpr = window.devicePixelRatio || 1

    // Check if mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    )

    // Check hardware concurrency (CPU cores)
    const cores = navigator.hardwareConcurrency || 2

    // Determine quality
    quality.value = 'ultra'
    if (isMobile || cores <= 2) {
      quality.value = 'low'
    } else if (dpr <= 1 || cores <= 4) {
      quality.value = 'medium'
    } else if (dpr <= 2) {
      quality.value = 'high'
    }
  })

  function setQuality(level: QualityLevel) {
    quality.value = level
  }

  return {
    quality: readonly(quality),
    settings,
    setQuality,
  }
}
