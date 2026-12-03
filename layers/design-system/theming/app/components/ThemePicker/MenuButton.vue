<script setup lang="ts">
  import type { ButtonProps } from '@nuxt/ui'

  // A UButton styled by `themeLayer.themePicker.trigger` in app.config; attrs win (MastNav pattern)
  defineOptions({ inheritAttrs: false })

  // app.config types the trigger loosely (see ThemePickerTrigger); UButton validates the values
  const trigger = ((
    useAppConfig().themeLayer as { themePicker?: { trigger?: unknown } } | undefined
  )?.themePicker?.trigger ?? {}) as ButtonProps
</script>

<template>
  <UButton aria-label="Theme picker" v-bind="{ ...trigger, ...$attrs }" />
</template>
