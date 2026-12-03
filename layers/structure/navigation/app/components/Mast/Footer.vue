<script setup lang="ts">
  import type { SiteConfig } from '#layers/core/app/types/site'

  // Attrs (ui…) fall through to UFooter; every slot is forwarded. Without a #bottom slot the
  // footer shows site.copyright ("{year}" is replaced), else "Copyright © <year> <author>"
  const site = useAppConfig().site as SiteConfig | undefined
  const year = useState('footer-year', () => new Date().getFullYear())
  const copyright = computed(() =>
    site?.copyright
      ? site.copyright.replaceAll('{year}', String(year.value))
      : ['Copyright ©', year.value, site?.author?.name].filter(Boolean).join(' ')
  )
</script>

<template>
  <UFooter>
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name v-bind="slotProps ?? {}" />
    </template>
    <template v-if="!$slots.bottom" #bottom>
      <div class="pt-10">
        <p class="text-muted text-center text-sm">{{ copyright }}</p>
      </div>
    </template>
  </UFooter>
</template>
