<script setup lang="ts">
  const {
    open = false,
    title = 'Information',
    body = '',
    icon = 'lucide:info',
    size = 'md',
    variant = 'dialog',
  } = defineProps<{
    open?: boolean
    title?: string
    body?: string
    icon?: string
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
    variant?: 'dialog' | 'fullscreen' | 'sheet' | 'drawer'
  }>()

  const emit = defineEmits<{
    'update:open': [value: boolean]
    close: []
  }>()
</script>

<template>
  <BaseModal
    :open
    :title
    :size
    :variant
    @update:open="($event) => emit('update:open', $event)"
    @close="() => emit('close')"
  >
    <div class="flex gap-4">
      <div
        class="bg-info-100 flex size-10 shrink-0 items-center justify-center rounded-full dark:bg-(--ui-color-info-900)/30"
      >
        <UIcon :name="icon" class="text-info-500 size-5" />
      </div>
      <div class="space-y-2">
        <p class="text-default text-sm leading-relaxed">
          {{ body }}
        </p>
        <slot />
      </div>
    </div>
    <template #footer="{ dismiss }">
      <UButton @click="dismiss"> Got it </UButton>
    </template>
  </BaseModal>
</template>
