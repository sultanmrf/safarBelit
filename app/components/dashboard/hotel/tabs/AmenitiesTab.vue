<template>
  <div class="space-y-4">
    <div class="flex justify-between items-center">
      <h3 class="text-base font-semibold">امکانات</h3>
      <UButton
        type="button"
        size="sm"
        color="primary"
        variant="soft"
        icon="i-heroicons-plus"
        @click="addAmenity"
      >
        افزودن امکان
      </UButton>
    </div>

    <div class="space-y-3">
      <div
        v-for="(amenity, index) in formData.amenities"
        :key="amenity.id"
        class="flex gap-3 items-center"
      >
        <div class="flex-1">
          <UInput
            v-model="amenity.title"
            placeholder="نام امکان"
            class="w-full"
          />
        </div>
        <USelect v-model="amenity.type" :items="AMENITY_TYPES" class="w-28" />
        <UButton
          type="button"
          color="error"
          variant="soft"
          icon="i-heroicons-trash"
          @click="removeAmenity(index)"
        />
      </div>
    </div>

    <p
      v-if="formData.amenities.length === 0"
      class="text-sm text-gray-500 text-center py-4"
    >
      هیچ امکانی ثبت نشده است
    </p>
  </div>
</template>

<script setup lang="ts">
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import { AMENITY_TYPES } from "~/utils/dashboard/hotelOptions";

const props = defineProps<{ formData: AdminHotelFormData }>();

const addAmenity = () => {
  props.formData.amenities.push({
    id: Date.now(),
    title: "",
    icon: "",
    type: "hotel",
  });
};

const removeAmenity = (index: number) => {
  props.formData.amenities.splice(index, 1);
};
</script>
