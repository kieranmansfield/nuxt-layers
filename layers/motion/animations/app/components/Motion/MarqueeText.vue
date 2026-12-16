<script setup lang="ts">
  import type { ScrollTrigger as GSAPScrollTrigger } from 'gsap/ScrollTrigger'

  import { resolveSpring, type SpringPreset } from '../../utils/spring'

  interface VelocityMapping {
    input: [number, number]
    output: [number, number]
  }

  const {
    texts = [],
    velocity = 100,
    className = '',
    damping = undefined,
    stiffness = undefined,
    spring = undefined,
    velocityMapping = { input: [0, 1000] as [number, number], output: [0, 5] as [number, number] },
    pauseOnHover = false,
    parallaxClassName = '',
    scrollerClassName = '',
    parallaxStyle = {},
    scrollerStyle = {},
  } = defineProps<{
    texts?: string[]
    velocity?: number
    className?: string
    damping?: number
    stiffness?: number
    /** Scales the default stiffness/damping; explicit values win */
    spring?: SpringPreset
    velocityMapping?: VelocityMapping
    pauseOnHover?: boolean
    parallaxClassName?: string
    scrollerClassName?: string
    parallaxStyle?: Record<string, string | number>
    scrollerStyle?: Record<string, string | number>
  }>()

  const { gsap, ScrollTrigger } = useGsap()
  const reduced = useReducedMotion()
  const springs = (
    useAppConfig() as { animationsLayer?: { springs?: Parameters<typeof resolveSpring>[2] } }
  ).animationsLayer?.springs
  const { velocityFactor } = useMarqueeVelocity({
    ...resolveSpring({ stiffness: 400, damping: 50 }, { spring, stiffness, damping }, springs),
    velocityMapping,
  })

  const containerRef = useTemplateRef<HTMLElement[]>('containerRef')

  const copyRefs = ref<HTMLSpanElement[]>([])

  const { copyWidths, calculatedCopies } = useMarqueeCopies(
    containerRef,
    copyRefs,
    computed(() => texts.length)
  )

  const baseX = ref<number[]>([])
  const directionFactors = ref<number[]>([])
  const isPaused = ref(false)

  let scrollTriggerInstance: GSAPScrollTrigger | null = null
  let animLastTime = 0

  const wrap = (min: number, max: number, v: number): number => {
    const range = max - min
    if (range === 0) return min
    return ((((v - min) % range) + range) % range) + min
  }

  const scrollTransforms = computed(() =>
    texts.map((_, index) => {
      const singleWidth = copyWidths.value[index]
      if (!singleWidth) return '0px'
      return `${wrap(-singleWidth, 0, baseX.value[index] ?? 0)}px`
    })
  )

  const setCopyRef = (el: Element | ComponentPublicInstance | null, index: number) => {
    if (el instanceof HTMLSpanElement) copyRefs.value[index] = el
  }

  function animate() {
    if (isPaused.value || reduced.value) return

    const now = performance.now()
    const delta = animLastTime ? now - animLastTime : 16
    animLastTime = now

    texts.forEach((_, index) => {
      const baseVelocity = index % 2 === 0 ? velocity : -velocity
      let moveBy = (directionFactors.value[index] ?? 1) * baseVelocity * (delta / 1000)

      if (velocityFactor.value < 0) {
        directionFactors.value[index] = -1
      } else if (velocityFactor.value > 0) {
        directionFactors.value[index] = 1
      }

      moveBy += (directionFactors.value[index] ?? 1) * moveBy * velocityFactor.value
      baseX.value[index] = (baseX.value[index] ?? 0) + moveBy
    })
  }

  onMounted(async () => {
    await nextTick()

    baseX.value = Array.from({ length: texts.length }, () => 0)
    directionFactors.value = Array.from({ length: texts.length }, () => 1)
    animLastTime = performance.now()

    const firstContainer = containerRef.value?.[0]
    if (firstContainer) {
      scrollTriggerInstance = ScrollTrigger.create({
        trigger: firstContainer,
        start: 'top bottom',
        end: 'bottom top',
      })
    }

    gsap.ticker.add(animate)
  })

  onUnmounted(() => {
    gsap.ticker.remove(animate)
    scrollTriggerInstance?.kill()
  })
</script>

<template>
  <section
    class="w-full overflow-x-hidden"
    @mouseenter="() => (isPaused = pauseOnHover)"
    @mouseleave="() => (isPaused = false)"
  >
    <div
      v-for="(text, index) in texts"
      :key="index"
      ref="containerRef"
      class="relative w-full overflow-x-hidden overflow-y-visible"
      :class="parallaxClassName"
      :style="parallaxStyle"
    >
      <div
        class="font-styles-logo text-neutral flex py-2 text-center font-sans text-4xl font-medium tracking-tight whitespace-nowrap drop-shadow md:text-7xl md:leading-20"
        :class="scrollerClassName"
        :style="{ transform: `translateX(${scrollTransforms[index] ?? '0px'})`, ...scrollerStyle }"
      >
        <span
          v-for="spanIndex in calculatedCopies[index] ?? 15"
          :key="spanIndex"
          :ref="spanIndex === 1 ? (el) => setCopyRef(el, index) : undefined"
          class="text-primary-500 shrink-0"
          :class="className"
        >
          {{ text }}&nbsp;
        </span>
      </div>
    </div>
  </section>
</template>
