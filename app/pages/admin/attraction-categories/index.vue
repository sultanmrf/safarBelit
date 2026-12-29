<template>
  <AdminCategoryManager resource="attraction-categories" title="دسته‌بندی جاذبه‌ها" />
</template>

<script setup lang="ts">
import AdminCategoryManager from "~/components/dashboard/category/AdminCategoryManager.vue";

definePageMeta({ layout: "admin" });
</script>
