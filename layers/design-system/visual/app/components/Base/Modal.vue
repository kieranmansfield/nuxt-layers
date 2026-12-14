<script setup lang="ts">
  /**
   * BaseModal — overlay-compatible modal preset on Nuxt UI overlays, which supply the dialog role,
   * focus trap, Escape, portal and transitions. This adds presentation variants, a size scale,
   * a `ui` passthrough and a footer slot that receives `dismiss`.
   *
   * variant: dialog (UModal, default) · fullscreen (UModal fullscreen) · sheet (USlideover from
   * the end edge) · drawer (UDrawer from the bottom). `ui` is merged per key over the defaults.
   *
   * Example:
   *   // components/ConfirmModal.vue
   *   <BaseModal title="Are you sure?" @confirm="..." />
   *
   *   // composables/confirmModal.ts
   *   export const useConfirmModal = createModal(ConfirmModal)
   */
  type Variant = 'dialog' | 'fullscreen' | 'sheet' | 'drawer'

  const {
    open = false,
    title = undefined,
    description = undefined,
    variant = 'dialog',
    size = 'md',
    ui = {},
  } = defineProps<{
    open?: boolean
    title?: string
    description?: string
    variant?: Variant
    /** Width for dialog and sheet; `full` is the same as variant="fullscreen" */
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
    ui?: Record<string, string>
  }>()

  const emit = defineEmits<{
    'update:open': [value: boolean]
    close: []
  }>()

  const sizeClass = {
    sm: 'sm:max-w-sm',
    md: 'sm:max-w-md',
    lg: 'sm:max-w-lg',
    xl: 'sm:max-w-xl',
    full: '',
  } as const

  const components = {
    dialog: resolveComponent('UModal'),
    fullscreen: resolveComponent('UModal'),
    sheet: resolveComponent('USlideover'),
    drawer: resolveComponent('UDrawer'),
  }

  const fullscreen = computed(() => variant === 'fullscreen' || size === 'full')

  const mergedUi = computed(() => {
    const width = variant === 'drawer' || fullscreen.value ? '' : sizeClass[size]
    return {
      ...ui,
      overlay: ['z-(--z-modal)', ui.overlay].filter(Boolean).join(' '),
      content: ['z-(--z-modal)', width, ui.content].filter(Boolean).join(' '),
      footer: ['justify-end gap-3', ui.footer].filter(Boolean).join(' '),
    }
  })

  function dismiss() {
    emit('update:open', false)
    emit('close')
  }
</script>

<template>
  <component
    :is="components[variant]"
    :open
    v-bind="{
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...((variant === 'dialog' || variant === 'fullscreen') && { fullscreen }),
    }"
    :ui="mergedUi"
    @update:open="(value: boolean) => !value && dismiss()"
  >
    <template v-if="$slots.header" #header>
      <slot name="header" />
    </template>
    <template v-if="$slots.default" #body>
      <slot />
    </template>
    <template v-if="$slots.footer" #footer>
      <slot name="footer" :dismiss />
    </template>
  </component>
</template>
