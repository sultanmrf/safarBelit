<template>
  <div v-if="loading" class="flex items-center justify-center py-24">
    <DashboardLoadingDot />
  </div>

  <div v-else-if="!room" class="space-y-4 py-24 text-center">
    <p class="text-gray-500">اتاق مورد نظر یافت نشد</p>
    <UButton
      color="neutral"
      variant="outline"
      @click="navigateTo(`/admin/hotels/${hotelId}/edit?tab=rooms`)"
    >
      بازگشت به اتاق‌های هتل
    </UButton>
  </div>

  <HotelRoomFormEditor v-else :hotel-id="hotelId" :room="room" />
</template>

<script setup lang="ts">
import HotelRoomFormEditor from "~/components/dashboard/hotel/room/HotelRoomFormEditor.vue";
import type { AdminRoom, AdminRoomResponse } from "~~/types/hotel/admin-room";
import { useAdminHotelRoomsRepository } from "~~/repositories/dashboard/hotel-rooms.repository";

definePageMeta({ layout: "admin" });

const route = useRoute();
const hotelId = Number(route.params.id);
const roomId = Number(route.params.roomId);

const repository = useAdminHotelRoomsRepository();
const { data, pending: loading } = repository.getById(hotelId, roomId);

const room = computed<AdminRoom | null>(() => {
  const response = data.value as unknown as AdminRoomResponse | null;
  return response?.data ?? null;
});
</script>