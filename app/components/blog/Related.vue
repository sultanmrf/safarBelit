<template>
  <section v-if="items.length" class="section-blog-related mt-12">
    <h2 class="text-xl font-bold text-gray-900 mb-6">مقالات مرتبط</h2>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <CardsBlogCard
        v-for="item in items"
        :key="item.slug"
        :title="item.title"
        :src="item.thumbnail"
        :link="getBlogLink(item.slug)"
        :description="stripHtml(item.excerpt)"
        :category-label="getBlogCategoryLabel(item.category)"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Blog } from "~~/types/blog"
import { getBlogCategoryLabel, getBlogLink, stripHtml } from "~/utils/blog"

defineProps<{
  items: Blog[]
}>()
</script>
