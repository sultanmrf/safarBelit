<template>
  <div v-if="loading" class="flex items-center justify-center py-24">
     <DashboardLoadingDot/>
  </div>

  <div v-else-if="!city" class="py-24 text-center space-y-4">
    <p class="text-gray-500">شهر مورد نظر یافت نشد</p>
    <UButton color="neutral" variant="outline" @click="navigateTo('/admin/cities')">
      بازگشت به لیست شهرها
    </UButton>
  </div>

  <CityFormEditor v-else :city="city" />
</template>

<script setup lang="ts">
import CityFormEditor from "~/components/dashboard/city/CityFormEditor.vue";
import type { City } from "~~/types/cities";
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
</script>