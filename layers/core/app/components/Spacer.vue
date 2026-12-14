<script setup lang="ts">
  /**
   * Spacer — flexible remaining space inside HStack/VStack. Flex-only (`flex: 1`): it does
   * nothing inside a grid, so it has no effect in ZStack or a snapped HStack.
   * See nuxt-declarative-layout-system-spec.md §9.
   */

  const { basis = undefined } = defineProps<{
    /** Fixed CSS length instead of flexible — rare; only when a concrete need arises. */
    basis?: string
  }>()
</script>

<template>
  <div class="spacer" aria-hidden="true" :style="basis ? { flex: `0 0 ${basis}` } : undefined" />
</template>

<style scoped>
  .spacer {
    flex: 1 1 auto;
  }
</style>
