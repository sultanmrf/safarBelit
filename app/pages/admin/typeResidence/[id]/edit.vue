<template>
  <div v-if="loading" class="flex items-center justify-center py-24">
    <DashboardLoadingDot />
  </div>

  <div v-else-if="!hotelType" class="py-24 text-center space-y-4">
    <p class="text-gray-500">نوع اقامتگاه یافت نشد</p>
    <UButton
      color="neutral"
      variant="outline"
      @click="navigateTo('/admin/typeResidence')"
    >
      بازگشت به لیست
    </UButton>
  </div>

  <HotelTypeFormEditor v-else :hotel-type="hotelType" />
</template>

<script setup lang="ts">
import HotelTypeFormEditor from "~/components/dashboard/hotel-type/HotelTypeFormEditor.vue";
import type { AdminHotelType } from "~~/types/hotel_type";
import { useHotelTypesRepository } from "~~/repositories/dashboard/hotel-types.repository";

definePageMeta({ layout: "admin" });

const route = useRoute();
const id = Number(route.params.id);

const repository = useHotelTypesRepository();
const { data, pending: loading } = repository.getById(id);

const hotelType = computed<AdminHotelType | null>(() => {
  const response = data.value as unknown as { data: AdminHotelType } | null;
  return response?.data ?? null;
});
</script>