<template>
  <AdminSeoPageShell
    back-to="/admin/cities"
    :entity-label="entityLabel"
    owner-type="city"
    :owner-id="city?.id ?? null"
    :placeholders="placeholders"
    :loading="loading"
  />
</template>

<script setup lang="ts">
import type { City } from "~~/types/cities";
import type { SeoPlaceholders } from "~~/types/seo";
import AdminSeoPageShell from "~/components/dashboard/seo/AdminSeoPageShell.vue";
import { useCitiesRepository } from "~~/repositories/dashboard/cities.repository";

definePageMeta({ layout: "admin" });

const route = useRoute();
const id = Number(route.params.id);

const repository = useCitiesRepository();
const { data, pending: loading } = repository.getById(id);

const city = computed<City | null>(() => {
  const response = data.value as unknown as { data: City } | null;
  return response?.data ?? null;
});

const entityLabel = computed(() => {
  const name = city.value?.name?.trim();
  return name ? `سئوی شهر ${name}` : "سئوی شهر";
});

const placeholders = computed<SeoPlaceholders>(() => {
  const name = city.value?.name?.trim() || "شهر";
  const slug = city.value?.slug?.trim() || "city-slug";

  return {
    metaTitle: `رزرو هتل ${name} | بهترین هتل‌های ${name}`,
    metaDescription: `رزرو آنلاین هتل در ${name} با بهترین قیمت و تخفیف ویژه.`,
    canonical: `https://safarbelit.ir/hotels/${slug}`,
    ogTitle: `رزرو هتل ${name}`,
    ogDescription: `راهنمای سفر و رزرو هتل در ${name}`,
  };
});
</script>