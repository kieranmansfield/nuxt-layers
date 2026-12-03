<script setup lang="ts">
  import { definedProps } from '../../composables/typography'
  import type { TypographyStyleProps } from '../../types/typography'

  // Alias for <Typography variant="quote">, kept so existing templates keep working.
  // eslint-disable-next-line vue/define-props-destructuring, vue/no-unused-properties -- forwarded whole
  const props = defineProps<TypographyStyleProps>()
</script>

<template>
  <Typography variant="quote" v-bind="definedProps(props)"><slot /></Typography>
</template>
