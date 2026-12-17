<template>
  <AdminSeoPageShell
    back-to="/admin/province"
    :entity-label="entityLabel"
    owner-type="province"
    :owner-id="province?.id ?? null"
    :placeholders="placeholders"
    :loading="loading"
  />
</template>

<script setup lang="ts">
import type { Province } from "~~/types/provinces";
import type { SeoPlaceholders } from "~~/types/seo";
import AdminSeoPageShell from "~/components/dashboard/seo/AdminSeoPageShell.vue";
import { useProvincesRepository } from "~~/repositories/dashboard/provinces.repository";

definePageMeta({ layout: "admin" });

const route = useRoute();
const id = Number(route.params.id);

const repository = useProvincesRepository();
const { data, pending: loading } = repository.getById(id);

const province = computed<Province | null>(() => {
  const response = data.value as unknown as { data: Province } | null;
  return response?.data ?? null;
});

const entityLabel = computed(() => {
  const name = province.value?.name?.trim();
  return name ? `سئوی استان ${name}` : "سئوی استان";
});

const placeholders = computed<SeoPlaceholders>(() => {
  const name = province.value?.name?.trim() || "استان";
  const slug = province.value?.slug?.trim() || "province-slug";

  return {
    metaTitle: `رزرو هتل در استان ${name} | سفر بلیط`,
    metaDescription: `راهنمای سفر و رزرو هتل در استان ${name} با بهترین قیمت`,
    canonical: `https://safarbelit.ir/provinces/${slug}`,
    ogTitle: `رزرو هتل در استان ${name}`,
    ogDescription: `راهنمای سفر و رزرو هتل در استان ${name}`,
  };
});
</script>