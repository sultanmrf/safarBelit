<template>
  <AdminCategoryManager resource="article-categories" title="دسته‌بندی مقالات" />
</template>

<script setup lang="ts">
import AdminCategoryManager from "~/components/dashboard/category/AdminCategoryManager.vue";

definePageMeta({ layout: "admin" });
</script>
