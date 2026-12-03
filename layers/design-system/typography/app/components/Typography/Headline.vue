<script lang="ts" setup>
  import { definedProps } from '../../composables/typography'
  import type { HeadingLevel, TypographyStyleProps } from '../../types/typography'

  // Alias for <Typography variant="heading">, kept so existing templates keep working.
  // eslint-disable-next-line vue/define-props-destructuring, vue/no-unused-properties -- forwarded whole
  const props = defineProps<TypographyStyleProps & { level?: HeadingLevel }>()
</script>

<template>
  <Typography variant="heading" v-bind="definedProps(props)"><slot /></Typography>
</template>
