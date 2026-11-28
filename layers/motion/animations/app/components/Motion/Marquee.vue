<script setup lang="ts">
  const {
    speed = 50,
    direction = 'left',
    pauseOnHover = true,
    gap = '2rem',
    velocityBased = false,
    velocitySensitivity = 0.5,
    velocityDirection = false,
    minSpeed = 0.2,
    maxSpeed = 5,
  } = defineProps<{
    /**
     * Base animation speed in pixels per second
     */
    speed?: number
    /**
     * Direction of scroll
     */
    direction?: 'left' | 'right'
    /**
     * Pause animation on hover
     */
    pauseOnHover?: boolean
    /**
     * Gap between repeated items
     */
    gap?: string
    /**
     * Enable velocity-based speed (scroll velocity affects marquee speed)
     */
    velocityBased?: boolean
    /**
     * How much scroll velocity affects speed (0-1)
     * 0 = no effect, 1 = velocity fully controls speed
     */
    velocitySensitivity?: number
    /**
     * Reverse direction based on scroll direction
     */
    velocityDirection?: boolean
    /**
     * Minimum speed multiplier when using velocity
     */
    minSpeed?: number
    /**
     * Maximum speed multiplier when using velocity
     */
    maxSpeed?: number
  }>()

  const { gsap } = useGsap()
  const reduced = useReducedMotion()
  const { velocity: scrollVelocity, direction: scrollDirection } = useSmoothScroll()

  const contentRef = useTemplateRef<HTMLElement>('contentRef')
  const copyRef = useTemplateRef<HTMLElement>('copyRef')

  const tweenRef = ref<gsap.core.Tween | null>(null)

  const isPaused = ref(false)
  const currentTimeScale = ref(1)

  // One period is one copy plus its trailing gap (each copy pads itself by `gap`), so the
  // wrap point lands exactly on the second copy. x always stays in [-period, 0).
  // fallow-ignore-next-line complexity -- GSAP + layout measurement, checked in the playground
  function build() {
    const content = contentRef.value
    const period = copyRef.value?.offsetWidth ?? 0
    if (!content || period === 0) return

    const prev = tweenRef.value
    const timeScale = prev?.timeScale() ?? 1
    prev?.kill()

    const wrap = gsap.utils.wrap(-period, 0)
    gsap.set(content, { x: direction === 'left' ? 0 : -period })
    const tween = gsap.to(content, {
      x: direction === 'left' ? `-=${period}` : `+=${period}`,
      duration: period / speed,
      ease: 'none',
      repeat: -1,
      modifiers: { x: gsap.utils.unitize((x) => wrap(Number(x))) },
      paused: reduced.value,
    })
    // Start deep inside the repeats so a negative timeScale (velocityDirection) can play backwards
    tween.totalTime(tween.duration() * 1000)
    tween.timeScale(timeScale)
    tweenRef.value = tween
  }

  onMounted(build)
  useResizeObserver(copyRef, build)

  // Reduced motion holds the marquee still (and resumes it if the preference is turned off)
  watch(reduced, (r) => tweenRef.value?.paused(r))

  // Watch velocity changes for velocity-based animation
  watch(
    [scrollVelocity, scrollDirection],
    ([vel, dir]) => {
      if (!velocityBased || !tweenRef.value || isPaused.value) return

      // Calculate velocity multiplier
      const absVelocity = Math.abs(vel)
      const velocityEffect = absVelocity * velocitySensitivity * 0.02

      // Base multiplier from velocity magnitude
      let multiplier = 1 + velocityEffect

      // Clamp to min/max
      multiplier = Math.max(minSpeed, Math.min(maxSpeed, multiplier))

      // Optionally reverse direction based on scroll direction
      if (velocityDirection && dir !== 0) {
        const baseDirection = direction === 'left' ? 1 : -1
        multiplier *= dir * baseDirection
      }

      // Smoothly interpolate to target
      gsap.to(currentTimeScale, {
        value: multiplier,
        duration: 0.3,
        ease: 'power2.out',
        onUpdate: () => {
          if (tweenRef.value) {
            tweenRef.value.timeScale(currentTimeScale.value)
          }
        },
      })
    },
    { immediate: false }
  )

  onUnmounted(() => {
    tweenRef.value?.kill()
  })

  function handleMouseEnter() {
    if (pauseOnHover && tweenRef.value) {
      gsap.to(tweenRef.value, { timeScale: 0, duration: 0.5 })
      isPaused.value = true
    }
  }

  function handleMouseLeave() {
    if (pauseOnHover && tweenRef.value) {
      gsap.to(tweenRef.value, { timeScale: currentTimeScale.value, duration: 0.5 })
      isPaused.value = false
    }
  }
</script>

<template>
  <div
    class="motion-marquee width-full overflow-hidden"
    :class="{ 'is-paused': isPaused }"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div ref="contentRef" class="motion-marquee__content flex w-max will-change-transform">
      <div ref="copyRef" class="flex shrink-0" :style="{ gap, paddingRight: gap }">
        <slot />
      </div>
      <!-- Duplicate for seamless loop -->
      <div class="flex shrink-0" :style="{ gap, paddingRight: gap }" aria-hidden="true">
        <slot />
      </div>
    </div>
  </div>
</template>
