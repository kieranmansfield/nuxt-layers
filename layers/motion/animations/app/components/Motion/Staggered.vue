<script setup lang="ts">
  // Explicit import so Staggered mounts under vitest's 'vue' project (no Nuxt auto-imports)
  // — same exemption as ElementTw.vue (eslint.config.mjs).
  import { computed, onMounted, useTemplateRef } from 'vue'

  import type { MotionPreset } from '#layers/core/app/types/motion'
  import type { MotionDuration } from '#layers/core/app/types/tokens'
  import { resolveDurationMs } from '#layers/core/app/utils/motion'

  import {
    resolveStaggerMs,
    staggerSteps,
    type StaggerOrder,
    type StaggerPace,
  } from '../../utils/stagger'

  /**
   * Reveals its direct children one after another with a shared entrance preset (the same
   * presets as MotionTransition, from transitions.css). Children are visible at rest when
   * rendered on the server; reduced motion shows them without moving. Duration left unset
   * falls back to the site default in app.config `transitionsLayer.presets`.
   */
  const {
    preset = 'fade',
    duration = undefined,
    stagger = 'base',
    order = 'start',
    delay = 0,
  } = defineProps<{
    preset?: MotionPreset
    /** Each child's animation: milliseconds, or a duration token */
    duration?: MotionDuration | number
    /** Gap between children: milliseconds, or a pace (tight 50 · base 100 · loose 200) */
    stagger?: StaggerPace | number
    /** Which child goes first: in source order, reversed, out from the middle, or shuffled */
    order?: StaggerOrder
    /** Milliseconds before the first child */
    delay?: number
  }>()

  // Stagger the rendered DOM children, not slot vnodes: a `ref`/`class` on `<slot>` becomes a
  // slot prop and never reaches an element, which left every item hidden for good.
  const reduced = useReducedMotion()
  const root = useTemplateRef<HTMLElement>('root')

  const style = computed(() =>
    duration === undefined ? undefined : { '--motion-duration': `${resolveDurationMs(duration)}ms` }
  )

  onMounted(() => {
    const el = root.value
    if (!el) return
    if (!reduced.value) {
      const children = [...el.children] as HTMLElement[]
      const steps = staggerSteps(children.length, order)
      const gap = resolveStaggerMs(stagger)
      children.forEach((child, index) => {
        child.style.animationDelay = `${delay + (steps[index] ?? index) * gap}ms`
        child.classList.add('motion-enter')
      })
    }
    el.dataset.ready = ''
  })
</script>

<template>
  <div ref="root" class="motion-staggered" :data-motion-preset="preset" :style>
    <slot />
  </div>
</template>
