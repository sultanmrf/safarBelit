<template>
  <div v-if="loading" class="flex items-center justify-center py-24">
    <DashboardLoadingDot />
  </div>

  <div v-else-if="!amenity" class="py-24 text-center space-y-4">
    <p class="text-gray-500">امکان مورد نظر یافت نشد</p>
    <UButton
      color="neutral"
      variant="outline"
      @click="navigateTo('/admin/amenities')"
    >
      بازگشت به لیست امکانات
    </UButton>
  </div>

  <AmenityFormEditor v-else :amenity="amenity" />
</template>

<script setup lang="ts">
import AmenityFormEditor from "~/components/dashboard/amenity/AmenityFormEditor.vue";
import type { Amenities, AmenitiesResponse } from "~~/types/amenities";
import { useAmentiesRepository } from "~~/repositories/dashboard/amenties.repository";

definePageMeta({ layout: "admin" });

const route = useRoute();
const id = Number(route.params.id);

const repository = useAmentiesRepository();

const { data, pending: loading } = repository.getById(id);

const amenity = computed<Amenities | null>(() => {
  const response = data.value as unknown as AmenitiesResponse | null;
  return response?.data ?? null;
});
</script>
