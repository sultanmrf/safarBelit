<template>
  <AdminCategoryManager resource="landing-categories" title="دسته‌بندی لندینگ‌ها" />
</template>

<script setup lang="ts">
import AdminCategoryManager from "~/components/dashboard/category/AdminCategoryManager.vue";

definePageMeta({ layout: "admin" });
</script>
