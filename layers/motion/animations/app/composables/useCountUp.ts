import type { ScrollTrigger as GSAPScrollTrigger } from 'gsap/ScrollTrigger'
import type { MaybeRefOrGetter } from 'vue'

import type { MotionDuration } from '#layers/core/app/types/tokens'

import { roundCountUp } from '../utils/countUp'

type UseCountUpOptions = {
  to: number
  from?: number
  /** Milliseconds, or a duration token */
  duration?: MotionDuration | number
  ease?: string
  format?: (n: number) => string
  once?: boolean
}

export function useCountUp(
  elementRef: MaybeRefOrGetter<HTMLElement | null>,
  options: MaybeRefOrGetter<UseCountUpOptions>
) {
  const { gsap, ScrollTrigger } = useGsap()
  const reduced = useReducedMotion()
  const opts = computed(() => toValue(options))
  const format = (n: number) => (opts.value.format ?? ((v: number) => v.toLocaleString()))(n)

  const displayValue = ref(format(opts.value.from ?? 0))
  const isComplete = ref(false)
  const counter = { value: opts.value.from ?? 0 }
  let started = false

  let scrollTriggerInstance: GSAPScrollTrigger | null = null
  let tween: gsap.core.Tween | null = null

  /** Tween the counter from its current value to the current `to`. */
  function tweenTo(to: number) {
    tween?.kill()
    const from = counter.value
    if (reduced.value) {
      counter.value = to
      displayValue.value = format(to)
      isComplete.value = true
      return
    }
    isComplete.value = false
    tween = gsap.to(counter, {
      value: to,
      duration: resolveDurationMs(opts.value.duration ?? 2000) / 1000,
      ease: opts.value.ease ?? 'power2.out',
      onUpdate: () => {
        displayValue.value = format(roundCountUp(counter.value, from, to))
      },
      onComplete: () => {
        isComplete.value = true
        displayValue.value = format(to)
      },
    })
  }

  /** Count again from `from`. Also what each scroll entry does. */
  function restart() {
    started = true
    tween?.kill()
    counter.value = opts.value.from ?? 0
    displayValue.value = format(counter.value)
    tweenTo(opts.value.to)
  }

  // A new target after the count started tweens on from where the counter is now.
  watch(
    () => opts.value.to,
    (to) => {
      if (started) tweenTo(to)
    }
  )

  onMounted(async () => {
    await nextTick()
    const el = toValue(elementRef)
    if (!el) return

    scrollTriggerInstance = ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: opts.value.once ?? true,
      onEnter: restart,
    })
  })

  onUnmounted(() => {
    tween?.kill()
    scrollTriggerInstance?.kill()
  })

  return { displayValue, isComplete, restart }
}
