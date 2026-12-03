<script setup lang="ts">
  /**
   * LayoutPageHeader — page title block, used by LayoutPage for visible headers.
   *
   * variant:
   * - centered — title over description, centered (default, or when there is no `back`)
   * - inline   — back button beside a left-aligned title (default when `back` is set)
   * - split    — title block on the start edge, #actions on the end edge; stacks below md
   *
   * Slots: #back (replaces the back button), #title, #description, #actions.
   * `ui` sets class strings per part (root, head, back, title, description, actions), merged over the
   * variant's defaults, so `back` is just a link and no longer decides the layout.
   *
   * @example
   * <LayoutPageHeader title="Projects" description="Things I've built" variant="split">
   *   <template #actions><UButton to="/new">New</UButton></template>
   * </LayoutPageHeader>
   */
  type Variant = 'centered' | 'inline' | 'split'
  type Part = 'root' | 'head' | 'back' | 'title' | 'description' | 'actions'

  const {
    title = undefined,
    description = undefined,
    back = undefined,
    variant = undefined,
    ui = {},
  } = defineProps<{
    title?: string
    description?: string
    /** Route for the back button */
    back?: string
    variant?: Variant
    ui?: Partial<Record<Part, string>>
  }>()

  const slots = useSlots()

  // One structure for every variant; the variants differ only in classes
  const UI: Record<Variant, Record<Part, string>> = {
    centered: {
      root: 'flex flex-col items-center gap-6 py-10 text-center',
      head: 'flex flex-col items-center gap-4',
      back: '',
      title: 'text-highlighted text-4xl font-bold',
      description: 'text-muted mt-3 text-lg',
      actions: 'flex flex-wrap justify-center gap-2',
    },
    inline: {
      root: 'flex items-center gap-4 py-6',
      head: 'flex items-center gap-4',
      back: '',
      title: 'text-highlighted text-3xl font-bold',
      description: 'text-muted',
      actions: 'ms-auto flex flex-wrap gap-2',
    },
    split: {
      root: 'flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between',
      head: 'flex items-center gap-4',
      back: '',
      title: 'text-highlighted text-3xl font-bold',
      description: 'text-muted mt-1',
      actions: 'flex flex-wrap gap-2',
    },
  }

  const resolved = computed<Variant>(() => variant ?? (back ? 'inline' : 'centered'))
  const cls = computed(() => {
    const base = UI[resolved.value]
    return Object.fromEntries(
      (Object.keys(base) as Part[]).map((k) => [k, [base[k], ui[k]].filter(Boolean).join(' ')])
    ) as Record<Part, string>
  })
  const hasBack = computed(() => !!back || !!slots.back)
  const hasDescription = computed(() => !!description || !!slots.description)
</script>

<template>
  <div :class="cls.root">
    <div :class="cls.head">
      <div v-if="hasBack" :class="cls.back">
        <slot name="back"><UButton :to="back" variant="ghost" icon="i-lucide-arrow-left" /></slot>
      </div>
      <div>
        <h1 :class="cls.title">
          <slot name="title">{{ title }}</slot>
        </h1>
        <p v-if="hasDescription" :class="cls.description">
          <slot name="description">{{ description }}</slot>
        </p>
      </div>
    </div>
    <div v-if="$slots.actions" :class="cls.actions"><slot name="actions" /></div>
  </div>
</template>
