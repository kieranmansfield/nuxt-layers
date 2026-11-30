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
    ratio,
    radius = 'none',
    hover = 'none',
    class: wrapperClass = '',
    imgClass = '',
  } = defineProps<PictureProps>()

  const RATIOS: Record<string, string> = {
    square: '1 / 1',
    video: '16 / 9',
    portrait: '3 / 4',
    landscape: '4 / 3',
  }
  const RADII = {
    none: '',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
  } as const
  const HOVER_FRAME = {
    none: '',
    zoom: 'group',
    lift: 'motion-safe:transition-transform motion-safe:duration-fast motion-safe:hover:-translate-y-1',
    dim: 'group',
  } as const
  const HOVER_IMG = {
    none: '',
    zoom: 'motion-safe:transition-transform motion-safe:duration-slow motion-safe:ease-emphasized motion-safe:group-hover:scale-105',
    lift: '',
    dim: 'transition-opacity duration-fast group-hover:opacity-80',
  } as const

  // A frame (ratio, radius or hover) clips the picture and makes the img fill it
  const framed = computed(() => !!ratio || radius !== 'none' || hover !== 'none')
  const frameClass = computed(() =>
    [
      framed.value && 'block overflow-hidden',
      RADII[radius],
      HOVER_FRAME[hover],
      wrapperClass,
    ]
      .filter(Boolean)
      .join(' ')
  )
  const frameStyle = computed(() =>
    ratio ? { aspectRatio: RATIOS[ratio] ?? ratio } : undefined
  )
  const imgClasses = computed(() =>
    [framed.value && 'size-full object-cover', HOVER_IMG[hover], imgClass].filter(Boolean).join(' ')
  )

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
    :class="frameClass"
    :style="frameStyle"
    :img-attrs="{ class: imgClasses }"
    v-bind="{ ...optional, ...$attrs }"
  />
</template>
