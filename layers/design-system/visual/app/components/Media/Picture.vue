<script lang="ts" setup>
  import { usePicture } from '../../composables/picture'
  import type { PictureProps } from '../../types/media'

  defineOptions({ inheritAttrs: false })

  const {
    src,
    alt,
    width,
    height,
    sizes = '100vw',
    format = 'webp',
    quality = 80,
    fit = 'cover',
    loading = 'lazy',
    fetchpriority = 'auto',
    decoding = 'async',
    provider,
    preset,
    densities,
    class: wrapperClass = '',
    imgClass = '',
  } = defineProps<PictureProps>()

  const { sizesString, computedFormat } = usePicture(
    () => sizes,
    () => format
  )

  // Optional props go through one object that drops undefined: NuxtPicture's props are
  // exact-optional, so `:width="undefined"` does not type-check.
  const optional = computed(() =>
    Object.fromEntries(
      Object.entries({ width, height, provider, preset, densities }).filter(
        ([, v]) => v !== undefined
      )
    )
  )
</script>

<template>
  <NuxtPicture
    :src
    :alt
    :sizes="sizesString"
    :format="computedFormat"
    :quality
    :fit
    :loading
    :fetchpriority
    :decoding
    :class="wrapperClass"
    :img-attrs="{ class: imgClass }"
    v-bind="{ ...optional, ...$attrs }"
  />
</template>
