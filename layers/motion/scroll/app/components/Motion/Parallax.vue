<script setup lang="ts">
  import type { ParallaxPreset } from '../../utils/parallax'

  /**
   * Moves its content at a different rate from the scroll. `preset` names a tuned look
   * (subtle, depth, counter, drift, image, turn; retune in app.config `scroll.parallaxPresets`);
   * speed/direction/rotate/scale passed explicitly win over it.
   */
  const {
    preset = undefined,
    speed = undefined,
    direction = undefined,
    rotate = undefined,
    scale = undefined,
    scrub = 0.5,
    as = 'div',
  } = defineProps<{
    preset?: ParallaxPreset
    /**
     * Parallax speed (-1 to 1, negative = slower than scroll)
     */
    speed?: number
    /**
     * Direction of parallax movement
     */
    direction?: 'vertical' | 'horizontal'
    /**
     * Enable rotation during parallax
     */
    rotate?: number
    /**
     * Enable scale during parallax
     */
    scale?: number
    /**
     * Scrub smoothness (0.1 = very smooth, 1 = instant)
     */
    scrub?: number
    /**
     * Tag to render as
     */
    as?: string
  }>()

  const configPresets = useAppConfig().scroll?.parallaxPresets
  const motion = computed(() =>
    resolveParallax({ preset, speed, direction, rotate, scale }, configPresets)
  )
  // `image`: a constant scale on the moving layer, inside a clipped box, so its edges never show
  const coverStyle = computed(() =>
    motion.value.cover ? { scale: String(motion.value.cover) } : undefined
  )

  const { gsap } = useGsap()
  const reduced = useReducedMotion()

  const containerRef = useTemplateRef<HTMLElement | null>('containerRef')
  const contentRef = useTemplateRef<HTMLElement | null>('contentRef')

  let tween: gsap.core.Tween | null = null

  onMounted(() => {
    if (!containerRef.value || !contentRef.value) return
    // ponytail: checked once at mount — a later reduced-motion toggle applies on next mount/reload; re-run set-up in a watch if live toggling matters
    if (reduced.value) return

    tween = gsap.to(contentRef.value, {
      scrollTrigger: {
        trigger: containerRef.value,
        start: 'top bottom',
        end: 'bottom top',
        scrub,
      },
      ease: 'none',
      ...parallaxMotionVars(motion.value),
    })
  })

  onUnmounted(() => {
    tween?.scrollTrigger?.kill()
    tween?.kill()
  })
</script>

<template>
  <component
    :is="as"
    ref="containerRef"
    class="motion-parallax"
    :class="{ 'overflow-clip': motion.cover }"
  >
    <div ref="contentRef" class="motion-parallax-content will-change-transform" :style="coverStyle">
      <slot />
    </div>
  </component>
</template>
