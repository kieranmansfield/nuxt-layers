import { describe, expect, it, vi } from 'vite-plus/test'
import { computed, onMounted, readonly, ref } from 'vue'

// Nuxt auto-imports — the 'unit' project has no Nuxt plugin to provide them
vi.stubGlobal('ref', ref)
vi.stubGlobal('computed', computed)
vi.stubGlobal('readonly', readonly)
vi.stubGlobal('onMounted', onMounted)

const { useRendererCapabilities } = await import('./useRendererCapabilities')

type Renderer = Parameters<ReturnType<typeof useRendererCapabilities>['detectFromRenderer']>[0]

describe('useRendererCapabilities', () => {
  it('reports a WebGPURenderer on its WebGPU backend as webgpu', () => {
    const caps = useRendererCapabilities()
    caps.detectFromRenderer({
      backend: { isWebGPUBackend: true },
      getPixelRatio: () => 2,
    } as unknown as Renderer)
    expect(caps.backend.value).toBe('webgpu')
    expect(caps.isWebGPU.value).toBe(true)
  })

  it('reports a WebGPURenderer that fell back to WebGL2 as webgl', () => {
    const caps = useRendererCapabilities()
    caps.detectFromRenderer({
      backend: { isWebGLBackend: true },
      getPixelRatio: () => 1,
    } as unknown as Renderer)
    expect(caps.backend.value).toBe('webgl')
    expect(caps.isWebGPU.value).toBe(false)
  })
})
