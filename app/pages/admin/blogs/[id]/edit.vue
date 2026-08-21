<template>
  <div v-if="loading" class="flex items-center justify-center py-24">
    <UIcon
      name="i-heroicons-arrow-path"
      class="w-8 h-8 animate-spin text-primary"
    />
  </div>

  <div v-else-if="!blog" class="py-24 text-center space-y-4">
    <p class="text-gray-500">مقاله مورد نظر یافت نشد</p>
    <UButton color="neutral" variant="outline" @click="navigateTo('/admin/blogs')">
      بازگشت به لیست مقالات
    </UButton>
  </div>

  <BlogFormEditor v-else :blog="blog" />
</template>

<script setup lang="ts">
import BlogFormEditor from "~/components/dashboard/blog/BlogFormEditor.vue";
import type { Blog } from "~~/types/blog";

definePageMeta({ layout: "admin" });

const route = useRoute();
const id = Number(route.params.id);

const { data: blogs, pending: loading } = await useFetch<Blog[]>(
  "/api/dashboard/blogs",
);

const blog = computed(() => blogs.value?.find((b) => b.id === id) ?? null);
</script>
