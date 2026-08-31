<template>
  <section class="blog-content prose prose-sm md:prose-base max-w-none leading-8" v-html="content">
  </section>
</template>

<script setup lang="ts">

const props = defineProps<{
  content: string
}>()

</script>
