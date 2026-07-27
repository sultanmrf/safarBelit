<template>
  <article class="blog-content prose prose-sm md:prose-base max-w-none text-gray-700 leading-8">
    <p v-for="(paragraph, index) in paragraphs" :key="index">
      {{ paragraph }}
    </p>
  </article>
</template>

<script setup lang="ts">
import { splitBlogContent } from "~/utils/blog"

const props = defineProps<{
  content: string
}>()

const paragraphs = computed(() => splitBlogContent(props.content))
</script>
