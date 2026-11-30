import type { MaybeRef } from 'vue'

export function useCursorFollower(opts: { smoothing?: MaybeRef<number> } = {}) {
  const { gsap } = useGsap()
  const { x: mouseX, y: mouseY } = useMouse({ type: 'client' })

  const reduced = useReducedMotion()

  const x = ref(0)
  const y = ref(0)
  // useMouse reads 0,0 until the pointer moves; stay hidden until a real position arrives
  const ready = ref(false)

  function tick() {
    if (!ready.value) return
    // Reduced motion: track the pointer exactly instead of trailing it
    const factor = reduced.value ? 1 : (unref(opts.smoothing) ?? 0.15)
    x.value += (mouseX.value - x.value) * factor
    y.value += (mouseY.value - y.value) * factor
  }

  useEventListener(
    'pointermove',
    (e: PointerEvent) => {
      if (ready.value) return
      x.value = e.clientX
      y.value = e.clientY
      ready.value = true
    },
    { passive: true }
  )

  onMounted(() => gsap.ticker.add(tick))

  onUnmounted(() => gsap.ticker.remove(tick))

  return { x, y, ready }
}
