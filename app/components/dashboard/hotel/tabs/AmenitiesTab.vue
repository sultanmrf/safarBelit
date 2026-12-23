<template>
  <div class="space-y-4">
    <h3 class="text-base font-semibold">امکانات هتل</h3>

    <UFormField label="انتخاب امکانات" name="amenityIds">
      <USelectMenu
        v-model="amenityIds"
        value-key="value"
        :items="amenitiesOptions"
        multiple
        placeholder="امکانات هتل را انتخاب کنید"
        :search-input="{ placeholder: 'جستجوی امکان...' }"
        class="w-full"
      />
    </UFormField>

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

const amenitiesOptions = computed(() =>
  amenities.value.map((amenity) => ({
    label: amenity.name,
    value: amenity.id,
  })),
);

const amenityIds = computed({
  get: () => props.formData.amenityIds,
  set: (value: number[] | number | null | undefined) => {
    if (Array.isArray(value)) {
      props.formData.amenityIds = value;
      return;
    }
    props.formData.amenityIds = value != null ? [value] : [];
  },
});
</script>