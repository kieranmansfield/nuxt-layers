import type { WatchSource } from 'vue'

type Disposable = { dispose: () => void }

/**
 * Disposes a GPU resource (material, texture) when the source swaps it for a new one, and the
 * last one on unmount. For values built in a computed(), which otherwise leak a NodeMaterial
 * every time a non-uniform prop rebuilds them.
 */
export function useDisposeOnChange(source: WatchSource<Disposable | null | undefined>) {
  const dispose = (value: Disposable | null | undefined) => {
    try {
      value?.dispose()
    } catch {
      /* renderer already torn down */
    }
  }

  const stop = watch(source, (_, previous) => dispose(previous))

  onUnmounted(() => {
    stop()
    dispose(typeof source === 'function' ? source() : source.value)
  })
}
