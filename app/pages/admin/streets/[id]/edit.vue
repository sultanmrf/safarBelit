<template>
  <div v-if="loading" class="flex items-center justify-center py-24">
    <DashboardLoadingDot />
  </div>

  <div v-else-if="!street" class="py-24 text-center space-y-4">
    <p class="text-gray-500">خیابان مورد نظر یافت نشد</p>
    <UButton color="neutral" variant="outline" @click="navigateTo('/admin/streets')">
      بازگشت به لیست خیابان‌ها
    </UButton>
  </div>

  <StreetFormEditor v-else :street="street" />
</template>

<script setup lang="ts">
import StreetFormEditor from "~/components/dashboard/street/StreetFormEditor.vue";
import type { Street } from "~~/types/streets";
import { useStreetsRepository } from "~~/repositories/dashboard/streets.repository";

definePageMeta({ layout: "admin" });

const route = useRoute();
const id = Number(route.params.id);

const repository = useStreetsRepository();

const { data, pending: loading } = repository.getById(id);

const street = computed<Street | null>(() => {
  const response = data.value as unknown as { data: Street } | null;
  return response?.data ?? null;
});
</script>
