<script lang="ts" setup>
  import { definedProps } from '../../composables/typography'
  import type { TypographyStyleProps } from '../../types/typography'

  // Alias for <Typography variant="code">, kept so existing templates keep working.
  // eslint-disable-next-line vue/define-props-destructuring, vue/no-unused-properties -- forwarded whole
  const props = defineProps<TypographyStyleProps & { language?: string }>()
</script>

<template>
  <Typography variant="code" v-bind="definedProps(props)"><slot /></Typography>
</template>
