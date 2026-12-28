<template>
  <AdminSeoPageShell
    back-to="/admin/hotels"
    :entity-label="entityLabel"
    owner-type="hotel"
    :owner-id="hotel?.id ?? null"
    :placeholders="placeholders"
    :loading="loading"
  />
</template>

<script setup lang="ts">
import type { AdminHotel, AdminHotelResponse } from "~~/types/hotel/admin";
import type { SeoPlaceholders } from "~~/types/seo";
import AdminSeoPageShell from "~/components/dashboard/seo/AdminSeoPageShell.vue";
import { useAdminHotelsRepository } from "~~/repositories/dashboard/hotels.repository";

definePageMeta({ layout: "admin" });

const route = useRoute();
const hotelId = Number(route.params.id);

const repository = useAdminHotelsRepository();
const { data, pending: loading } = repository.getById(hotelId);

const hotel = computed<AdminHotel | null>(() => {
  const response = data.value as unknown as AdminHotelResponse | null;
  return response?.data ?? null;
});

const entityLabel = computed(() => {
  const name = hotel.value?.name?.trim();
  return name ? `سئوی هتل ${name}` : "سئوی هتل";
});

const placeholders = computed<SeoPlaceholders>(() => {
  const name = hotel.value?.name?.trim() || "هتل";
  const hotelSlug = hotel.value?.slug?.trim() || "hotel-slug";
  const citySlug =
    hotel.value?.city?.slug?.trim() || "city-slug";
  const cityName = hotel.value?.city?.name?.trim() || "شهر";
  const stars =
    hotel.value?.star_rating && hotel.value.star_rating > 0
      ? `${hotel.value.star_rating} ستاره`
      : "";

  return {
    metaTitle: `رزرو ${name}${stars ? ` ${stars}` : ""} ${cityName} | سفر بلیط`,
    metaDescription: hotel.value?.short_description?.trim()
      || hotel.value?.description?.slice(0, 155)?.trim()
      || `رزرو آنلاین ${name} در ${cityName} با بهترین قیمت و امکانات.`,
    canonical: `https://safarbelit.ir/hotels/${citySlug}/${hotelSlug}`,
    ogTitle: `رزرو ${name} — ${cityName}`,
    ogDescription:
      hotel.value?.short_description?.trim()
      || `رزرو آنلاین ${name} در ${cityName}`,
  };
});
</script>