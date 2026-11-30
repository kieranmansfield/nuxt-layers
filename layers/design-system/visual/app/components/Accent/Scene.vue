<script setup lang="ts">
  import type { AccentSceneConfig, BlobConfig } from '../../types/accent'

  const {
    preset = undefined,
    blobs = undefined,
    as = 'div',
  } = defineProps<{
    preset?: string
    blobs?: BlobConfig[]
    as?: string
  }>()

  const appConfig = useAppConfig()

  const resolvedBlobs = computed((): BlobConfig[] => {
    if (blobs) return blobs
    if (preset) {
      const scenes = (appConfig.visualLayer as Record<string, unknown> | undefined)
        ?.accentScenes as Record<string, AccentSceneConfig> | undefined
      return scenes?.[preset]?.blobs ?? []
    }
    return []
  })
</script>

<template>
  <component :is="as" class="relative isolate overflow-clip">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <AccentBlob
        v-for="(blob, i) in resolvedBlobs"
        :key="i"
        :x="blob.x"
        :y="blob.y"
        v-bind="{
          ...(blob.diameter !== undefined && { diameter: blob.diameter }),
          ...(blob.blur !== undefined && { blur: blob.blur }),
          ...(blob.opacity !== undefined && { opacity: blob.opacity }),
          ...(blob.color !== undefined && { color: blob.color }),
          ...(blob.shade !== undefined && { shade: blob.shade }),
          ...(blob.customColor !== undefined && { customColor: blob.customColor }),
        }"
      />
    </div>
    <div class="relative z-10">
      <slot />
    </div>
  </component>
</template>
