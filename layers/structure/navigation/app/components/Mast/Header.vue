<script lang="ts" setup>
  import type { SiteConfig } from '#layers/core/app/types/site'

  // Attrs (ui, to, mode…) fall through to UHeader; every slot is forwarded
  const appConfig = useAppConfig()
  const site = appConfig.site as SiteConfig | undefined
  const title = site?.title ?? 'Site Title'
</script>

<template>
  <UHeader :title>
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name v-bind="slotProps ?? {}" />
    </template>
  </UHeader>
</template>
