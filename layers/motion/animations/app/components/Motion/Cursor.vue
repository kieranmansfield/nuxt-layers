<script setup lang="ts">
  type CursorType = 'dot' | 'ring' | 'dot-ring' | 'glow'

  const {
    type = 'dot-ring',
    visible = true,
    dotSize = 8,
    ringSize = 36,
    glowSize = 80,
    smoothing = 0.15,
    dotSmoothing = undefined,
    ringSmoothing = undefined,
    glowSmoothing = undefined,
    color = 'var(--ui-color-primary-500)',
    hideCursor = true,
  } = defineProps<{
    type?: CursorType
    visible?: boolean
    dotSize?: number
    ringSize?: number
    glowSize?: number
    smoothing?: number
    dotSmoothing?: number
    ringSmoothing?: number
    glowSmoothing?: number
    color?: string
    hideCursor?: boolean
  }>()

  // Per-part smoothing defaults to a ratio of `smoothing` (0.35 / 0.1 / 0.08 at the 0.15 default),
  // so the one `smoothing` prop tunes the whole cursor.
  const dot = computed(() => dotSmoothing ?? smoothing * (7 / 3))
  const ring = computed(() => ringSmoothing ?? smoothing * (2 / 3))
  const glow = computed(() => glowSmoothing ?? smoothing * (8 / 15))

  // Primary follower: dot in 'dot'/'dot-ring', ring in 'ring', blob in 'glow'
  const primarySmoothing = computed(() => {
    if (type === 'glow') return glow.value
    if (type === 'ring') return ring.value
    return dot.value
  })

  const primary = useCursorFollower({ smoothing: primarySmoothing })
  // Secondary follower: lagging ring in 'dot-ring' only
  const secondary = useCursorFollower({ smoothing: ring })

  // Touch and pen-only devices have no hover pointer: render nothing, keep the native cursor
  // SSR has no media query; gate on mount so the first client render matches the server
  const mounted = useMounted()
  const fine = useMediaQuery('(pointer: fine)')
  const finePointer = computed(() => mounted.value && fine.value)

  watchEffect(() => {
    if (import.meta.server) return
    document.documentElement.style.cursor = hideCursor && finePointer.value ? 'none' : ''
  })

  onUnmounted(() => {
    document.documentElement.style.cursor = ''
  })
</script>

<template>
  <Teleport to="body">
    <div
      v-if="finePointer"
      class="motion-cursor pointer-events-none fixed inset-0 z-(--z-cursor) transition-opacity duration-300"
      :style="{ opacity: visible && primary.ready.value ? 1 : 0 }"
      aria-hidden="true"
    >
      <!-- dot — 'dot' and 'dot-ring' modes -->
      <div
        v-if="type === 'dot' || type === 'dot-ring'"
        class="absolute top-0 left-0 rounded-full will-change-transform"
        :style="{
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          backgroundColor: color,
          transform: `translate(${primary.x.value - dotSize / 2}px, ${primary.y.value - dotSize / 2}px)`,
        }"
      />

      <!-- ring — primary in 'ring' mode, secondary (lagging) in 'dot-ring' -->
      <div
        v-if="type === 'ring' || type === 'dot-ring'"
        class="absolute top-0 left-0 rounded-full border-2 will-change-transform"
        :style="{
          width: `${ringSize}px`,
          height: `${ringSize}px`,
          borderColor: color,
          transform:
            type === 'dot-ring'
              ? `translate(${secondary.x.value - ringSize / 2}px, ${secondary.y.value - ringSize / 2}px)`
              : `translate(${primary.x.value - ringSize / 2}px, ${primary.y.value - ringSize / 2}px)`,
        }"
      />

      <!-- glow — large blurred blob -->
      <div
        v-if="type === 'glow'"
        class="absolute top-0 left-0 rounded-full will-change-transform"
        :style="{
          width: `${glowSize}px`,
          height: `${glowSize}px`,
          backgroundColor: color,
          opacity: 0.3,
          filter: 'blur(20px)',
          transform: `translate(${primary.x.value - glowSize / 2}px, ${primary.y.value - glowSize / 2}px)`,
        }"
      />
    </div>
  </Teleport>
</template>
