<template>
  <div v-if="loading" class="flex items-center justify-center py-24">
    <UIcon
      name="i-heroicons-arrow-path"
      class="w-8 h-8 animate-spin text-primary"
    />
  </div>

  <div v-else-if="!hotel" class="py-24 text-center space-y-4">
    <p class="text-gray-500">هتل مورد نظر یافت نشد</p>
    <UButton color="neutral" variant="outline" @click="navigateTo('/admin/hotels')">
      بازگشت به لیست هتل‌ها
    </UButton>
  </div>

  <HotelFormEditor v-else :hotel="hotel" />
</template>

<script setup lang="ts">
import HotelFormEditor from "~/components/dashboard/hotel/HotelFormEditor.vue";
import type { Hotel } from "~~/types/hotel";

definePageMeta({ layout: "admin" });

const route = useRoute();
const id = Number(route.params.id);

const { data: hotels, pending: loading } = await useFetch<Hotel[]>(
  "/api/dashboard/hotels",
);

const hotel = computed(() => hotels.value?.find((h) => h.id === id) ?? null);
</script>
