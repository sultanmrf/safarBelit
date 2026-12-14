<template>
  <div v-if="loading" class="flex items-center justify-center py-24">
    <UIcon
      name="i-heroicons-arrow-path"
      class="w-8 h-8 animate-spin text-primary"
    />
  </div>

  <div v-else-if="!province" class="py-24 text-center space-y-4">
    <p class="text-gray-500">استان مورد نظر یافت نشد</p>
    <UButton color="neutral" variant="outline" @click="navigateTo('/admin/province')">
      بازگشت به لیست استان‌ها
    </UButton>
  </div>

  <ProvinceFormEditor v-else :province="province" />
</template>

<script setup lang="ts">
import ProvinceFormEditor from "~/components/dashboard/province/ProvinceFormEditor.vue";
import type { Province } from "~~/types/provinces";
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
</script>
