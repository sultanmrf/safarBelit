<template>
  <div v-if="loading" class="flex items-center justify-center py-24">
    <UIcon
      name="i-heroicons-arrow-path"
      class="w-8 h-8 animate-spin text-primary"
    />
  </div>

  <div v-else-if="!selectedAdminHotel" class="py-24 text-center space-y-4">
    <p class="text-gray-500">هتل مورد نظر یافت نشد</p>
    <UButton color="neutral" variant="outline" @click="navigateTo('/admin/hotels')">
      بازگشت به لیست هتل‌ها
    </UButton>
  </div>

  <HotelFormEditor v-else :admin-hotel="selectedAdminHotel" />
</template>

<script setup lang="ts">
import HotelFormEditor from "~/components/dashboard/hotel/HotelFormEditor.vue";
import { useHotel } from "~/composables/dashboard/useHotel";

definePageMeta({ layout: "admin" });

const route = useRoute();
const id = Number(route.params.id);

const { selectedAdminHotel, loading, fetchHotelById } = useHotel();

await fetchHotelById(id);
</script>