<script setup lang="ts">
  const {
    progress,
    diameter = 120,
    strokeWidth = 8,
    showPercentage = true,
    colors = ['var(--ui-primary)', 'var(--ui-secondary)', 'var(--ui-info)'],
    bgColor = 'var(--ui-bg-accented)',
    label = 'Progress',
  } = defineProps<{
    progress: number
    /** Pixel width and height of the ring */
    diameter?: number
    strokeWidth?: number
    showPercentage?: boolean
    colors?: [string, string, string]
    bgColor?: string
    /** Accessible name announced with the value. */
    label?: string
  }>()

  const value = computed(() => Math.min(1, Math.max(0, progress)))
  const percentage = computed(() => Math.round(value.value * 100))
  const radius = computed(() => (diameter - strokeWidth) / 2)
  const circumference = computed(() => 2 * Math.PI * radius.value)
  const strokeDasharray = computed(
    () => `${value.value * circumference.value} ${circumference.value}`
  )

  const gradientId = `progress-circular-gradient-${useId()}`
</script>

<template>
  <div
    class="progress-circular relative inline-flex items-center justify-center"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="percentage"
    :aria-label="label"
  >
    <svg
      :width="diameter"
      :height="diameter"
      class="-rotate-90"
      :viewBox="`0 0 ${diameter} ${diameter}`"
      aria-hidden="true"
    >
      <circle
        :cx="diameter / 2"
        :cy="diameter / 2"
        :r="radius"
        fill="none"
        :stroke="bgColor"
        :stroke-width
      />
      <circle
        :cx="diameter / 2"
        :cy="diameter / 2"
        :r="radius"
        fill="none"
        :stroke="`url(#${gradientId})`"
        :stroke-width
        stroke-linecap="round"
        :stroke-dasharray
        class="transition-[stroke-dasharray] duration-100"
      />
      <defs>
        <linearGradient :id="gradientId" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" :style="`stop-color: ${colors[0]}`" />
          <stop offset="50%" :style="`stop-color: ${colors[1]}`" />
          <stop offset="100%" :style="`stop-color: ${colors[2]}`" />
        </linearGradient>
      </defs>
    </svg>
    <span
      v-if="showPercentage"
      aria-hidden="true"
      class="absolute inset-0 flex items-center justify-center text-2xl font-bold tabular-nums"
    >
      {{ percentage }}%
    </span>
  </div>
</template>

<style scoped>
  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }
</style>
