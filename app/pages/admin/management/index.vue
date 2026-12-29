<template>
  <div class="py-8 space-y-6">
    <h1 class="text-2xl font-bold text-gray-900">بخش‌های مدیریت</h1>
    <UCard>
      <template #header><h2 class="font-semibold">داده‌های پایه</h2></template>
      <div class="flex flex-wrap gap-3">
        <UButton v-for="item in links" :key="item.to" :to="item.to" variant="soft" color="primary">{{ item.label }}</UButton>
      </div>
    </UCard>
    <UCard>
      <template #header><h2 class="font-semibold">مدیریت تکمیلی هتل و اتاق</h2></template>
      <div class="space-y-4">
        <UFormField label="هتل">
          <USelectMenu v-model="hotelId" :items="hotelOptions" value-key="value" :loading="hotelLoading" class="w-full" placeholder="انتخاب هتل" />
        </UFormField>
        <UAlert v-if="hotelError" color="error" :title="hotelError" />
        <UPagination v-if="hotelMeta && hotelMeta.last_page > 1" v-model:page="hotelPage" :total="hotelMeta.total" :items-per-page="hotelMeta.per_page" :disabled="hotelLoading" />
        <div v-if="hotelId" class="flex flex-wrap gap-2">
          <UButton :to="`/admin/hotels/${hotelId}/edit`" variant="outline" color="neutral">ویرایش هتل</UButton>
          <UButton :to="`/admin/hotels/${hotelId}/edit?tab=policies`" variant="soft">قوانین هتل</UButton>
          <UButton :to="`/admin/hotels/${hotelId}/child-age-ranges`" variant="soft">بازه‌های سنی کودک</UButton>
        </div>
        <UFormField v-if="hotelId" label="اتاق">
          <USelectMenu v-model="roomId" :items="roomOptions" value-key="value" :loading="roomLoading" class="w-full" placeholder="انتخاب اتاق" />
        </UFormField>
        <UAlert v-if="roomError" color="error" :title="roomError" />
        <UPagination v-if="hotelId && roomMeta && roomMeta.last_page > 1" :page="roomMeta.current_page" :total="roomMeta.total" :items-per-page="roomMeta.per_page" :disabled="roomLoading" @update:page="goToPage($event)" />
        <UButton v-if="hotelId && roomId && roomOptions.some((room) => room.value === roomId)" :to="`/admin/hotels/${hotelId}/rooms/${roomId}/daily-prices`" icon="i-heroicons-calendar-days">نرخ روزانه اتاق</UButton>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import { useHotel } from "~/composables/dashboard/useHotel";
import { useHotelRooms } from "~/composables/dashboard/useHotelRooms";

definePageMeta({ layout: "admin" });

const links = [
  { label: "دسته‌بندی جاذبه‌ها", to: "/admin/attraction-categories" },
  { label: "نوع جاذبه‌ها", to: "/admin/attraction-types" },
  { label: "دسته‌بندی لندینگ‌ها", to: "/admin/landing-categories" },
  { label: "دسته‌بندی مقالات", to: "/admin/article-categories" },
];
const hotelPage = ref(1);
const hotelId = ref<number>();
const roomId = ref<number>();
const { hotels, meta: hotelMeta, loading: hotelLoading, listError: hotelError, fetchHotels } = useHotel();
const { rooms, meta: roomMeta, query, loading: roomLoading, listError: roomError, goToPage } = useHotelRooms(hotelId);
const hotelOptions = computed(() => hotels.value.map((hotel) => ({ label: hotel.name, value: hotel.id })));
const roomOptions = computed(() => rooms.value.map((room) => ({ label: room.name, value: room.id })));

watch(hotelPage, async () => {
  hotelId.value = undefined;
  await fetchHotels({ page: hotelPage.value, per_page: 20 });
});
watch(hotelId, () => {
  roomId.value = undefined;
  query.page = 1;
});
watch(() => query.page, () => { roomId.value = undefined; });
onMounted(() => fetchHotels({ page: 1, per_page: 20 }));
</script>
