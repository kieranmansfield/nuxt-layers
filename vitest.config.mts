import { fileURLToPath } from 'node:url'

import { defineVitestProject } from '@nuxt/test-utils/config'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite-plus'
import { toRaw } from 'vue'

const nuxtRootDir = fileURLToPath(new URL('./apps/playground', import.meta.url))

// fallow-ignore-next-line complexity
function cloneSerializable<T>(value: T, seen = new WeakMap<object, unknown>()): T {
  if (value === null || typeof value !== 'object') {
    return value
  }

  const raw = toRaw(value as object) as T
  if (raw === null || typeof raw !== 'object') {
    return raw
  }

  if (seen.has(raw as object)) {
    return seen.get(raw as object) as T
  }

  if (Array.isArray(raw)) {
    const clone: unknown[] = []
    seen.set(raw as object, clone)

    for (const item of raw) {
      clone.push(cloneSerializable(item, seen))
    }

    return clone as T
  }

  if (raw instanceof Date) {
    return new Date(raw) as T
  }

  if (raw instanceof RegExp) {
    return new RegExp(raw) as T
  }

  if (raw instanceof Map) {
    const clone = new Map()
    seen.set(raw as object, clone)

    for (const [key, entry] of raw) {
      clone.set(cloneSerializable(key, seen), cloneSerializable(entry, seen))
    }

    return clone as T
  }

  if (raw instanceof Set) {
    const clone = new Set()
    seen.set(raw as object, clone)

    for (const entry of raw) {
      clone.add(cloneSerializable(entry, seen))
    }

    return clone as T
  }

  const clone: Record<string, unknown> = {}
  seen.set(raw as object, clone)

  for (const key of Reflect.ownKeys(raw as object)) {
    if (typeof key === 'symbol') {
      continue
    }

    const descriptor = Object.getOwnPropertyDescriptor(raw as object, key)
    if (descriptor?.enumerable) {
      clone[key] = cloneSerializable((raw as Record<string, unknown>)[key], seen)
    }
  }

  return clone as T
}

// fallow-ignore-next-line complexity
async function withStructuredCloneFallback<T>(callback: () => Promise<T>): Promise<T> {
  const originalStructuredClone = globalThis.structuredClone

  globalThis.structuredClone = ((...args: Parameters<typeof originalStructuredClone>) => {
    try {
      return originalStructuredClone(...args)
    } catch (error) {
      if (error instanceof DOMException && error.name === 'DataCloneError') {
        return cloneSerializable(args[0])
      }

      throw error
    }
  }) as typeof structuredClone

  try {
    const resolved = cloneSerializable(await callback())

    if (
      resolved &&
      typeof resolved === 'object' &&
      'plugins' in resolved &&
      Array.isArray((resolved as { plugins?: unknown[] }).plugins)
    ) {
      ;(resolved as { plugins: unknown[] }).plugins = (resolved as { plugins: unknown[] }).plugins
        .flat(Infinity)
        .filter(
          (plugin): plugin is { name: string } =>
            Boolean(plugin) &&
            typeof plugin === 'object' &&
            typeof (plugin as { name?: unknown }).name === 'string'
        )
    }

    return resolved
  } finally {
    globalThis.structuredClone = originalStructuredClone
  }
}

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      include: [
        'layers/*/app/utils/**',
        'layers/*/server/utils/**',
        'layers/*/*/app/utils/**',
        'layers/*/*/server/utils/**',
        'layers/**/server/utils/**',
      ],
      exclude: ['**/*.test.ts', '**/*.spec.ts'],
      reporter: ['text', 'html'],
    },
    projects: [
      {
        // Unlike the other projects, 'unit' has no Nuxt/Vite plugin resolving
        // #layers/* aliases for it — add the ones actually crossed by a
        // runtime (non-type-only) import from a unit-tested file.
        resolve: {
          alias: {
            '#layers/core/types': fileURLToPath(
              new URL('./layers/core/app/types', import.meta.url)
            ),
            '#layers/core': fileURLToPath(new URL('./layers/core', import.meta.url)),
            '#layers/canvas/types': fileURLToPath(
              new URL('./layers/render/canvas/app/types', import.meta.url)
            ),
            '#layers/metadata': fileURLToPath(new URL('./layers/data/metadata', import.meta.url)),
            'nuxt/server': fileURLToPath(new URL('./tests/stubs/nuxt-server.ts', import.meta.url)),
            'nitropack/runtime': fileURLToPath(
              new URL('./tests/stubs/nitropack-runtime.ts', import.meta.url)
            ),
          },
        },
        test: {
          name: 'unit',
          include: ['layers/**/*.test.ts', 'layers/**/*.spec.ts'],
          exclude: ['layers/**/app/components/**/*.test.ts', '**/node_modules/**'],
          environment: 'node',
        },
      },
      {
        test: {
          name: 'vitest',
          include: ['tests/vitest/**/*.{test,spec}.ts'],
          environment: 'node',
        },
      },
      {
        plugins: [vue()],
        resolve: {
          alias: {
            '#layers/core/types': fileURLToPath(
              new URL('./layers/core/app/types', import.meta.url)
            ),
            '#layers/core': fileURLToPath(new URL('./layers/core', import.meta.url)),
            '#components': fileURLToPath(
              new URL('./tests/stubs/nuxt-components.ts', import.meta.url)
            ),
          },
        },
        test: {
          name: 'vue',
          // Component-mount tests colocated with their .vue file (layer components
          // need happy-dom + the vue plugin, unlike the plain-function 'unit' project).
          include: ['tests/vue/**/*.{test,spec}.ts', 'layers/**/app/components/**/*.test.ts'],
          environment: 'happy-dom',
        },
      },
      await withStructuredCloneFallback(() =>
        defineVitestProject({
          test: {
            name: 'nuxt',
            include: ['tests/nuxt/**/*.{test,spec}.ts'],
            // The first files to start pay the cold Vite build of the whole playground in
            // setupNuxt (~25s on CI runners and growing with each layer), so leave headroom.
            hookTimeout: 60000,
            setupFiles: ['./tests/setup/gsap-teardown.ts'],
            environmentOptions: {
              nuxt: {
                rootDir: nuxtRootDir,
                domEnvironment: 'happy-dom',
              },
            },
          },
        })
      ),
    ],
  },
})
