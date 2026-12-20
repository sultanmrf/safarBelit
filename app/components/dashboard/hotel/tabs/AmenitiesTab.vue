<template>
  <div class="space-y-4">
    <h3 class="text-base font-semibold">امکانات هتل</h3>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div
        v-for="amenity in amenities"
        :key="amenity.id"
        class="p-3 border border-gray-200 dark:border-gray-800 rounded-lg"
      >
        <UCheckbox
          :model-value="formData.amenityIds.includes(amenity.id)"
          :label="amenity.name"
          @update:model-value="
            (checked) => toggleAmenity(amenity.id, checked === true)
          "
        />
      </div>
    </div>

    <p
      v-if="amenities.length === 0"
      class="text-sm text-gray-500 text-center py-4"
    >
      امکانی از API در دسترس نیست
    </p>
  </div>
</template>

<script setup lang="ts">
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import { useHotelAmenityOptions } from "~/composables/dashboard/useHotelAmenityOptions";

const props = defineProps<{ formData: AdminHotelFormData }>();

const { amenities } = useHotelAmenityOptions();

const toggleAmenity = (id: number, checked: boolean) => {
  const current = props.formData.amenityIds;
  props.formData.amenityIds = checked
    ? [...new Set([...current, id])]
    : current.filter((item) => item !== id);
};
</script>
