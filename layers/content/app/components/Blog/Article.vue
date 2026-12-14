<script setup lang="ts">
  import type { BlogCollectionItem } from '@nuxt/content'

  const { slug } = defineProps<{
    slug: string
  }>()

  const asBlog = (item: unknown) => item as BlogCollectionItem

  function formatDate(date?: string) {
    if (!date) return ''
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }
</script>

<template>
  <NuxtContentDetail collection="blog" :slug not-found-message="Blog post not found">
    <template #headline="{ item }">
      <HStack align="center" gap="xs" class="text-muted text-sm">
        <time v-if="asBlog(item).date">{{ formatDate(asBlog(item).date) }}</time>
        <UBadge v-if="asBlog(item).badge" color="primary" variant="subtle">
          {{ asBlog(item).badge }}
        </UBadge>
      </HStack>
    </template>

    <template #after-content="{ item }">
      <template v-if="asBlog(item).tags?.length">
        <USeparator class="my-8" />
        <div class="flex flex-wrap gap-2">
          <UBadge v-for="tag in asBlog(item).tags" :key="tag" color="neutral" variant="subtle">
            {{ tag }}
          </UBadge>
        </div>
      </template>
    </template>
  </NuxtContentDetail>
</template>
