<template>
  <div class="flex flex-wrap items-center gap-3 text-sm text-gray-500">
    <span>{{ author }}</span>
    <span class="text-gray-300">|</span>
    <span>{{ formattedDate }}</span>
    <span class="text-gray-300">|</span>
    <span>{{ readingTime }} دقیقه مطالعه</span>
    <span v-if="categoryLabel" class="text-gray-300">|</span>
    <UBadge v-if="categoryLabel" color="info" variant="soft">
      {{ categoryLabel }}
    </UBadge>
  </div>
</template>

<script setup lang="ts">
import { formatBlogDate, getBlogCategoryLabel } from "~/utils/blog"

const props = defineProps<{
  author: string
  publishedAt: string
  readingTime: number
  category: string
}>()

const formattedDate = computed(() => formatBlogDate(props.publishedAt))
const categoryLabel = computed(() => getBlogCategoryLabel(props.category))
</script>
