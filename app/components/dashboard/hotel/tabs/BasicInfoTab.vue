<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <UFormField label="نام هتل" name="name" required>
        <UInput
          v-model="formData.name"
          placeholder="نام هتل را وارد کنید"
          class="w-full"
        />
      </UFormField>

        <UFormField label="نام کامل هتل" name="name" required>
        <UInput
          v-model="formData.fullName"
          placeholder="نام کامل هتل را وارد کنید"
          class="w-full"
        />
      </UFormField>

      <UFormField
      label="اسلاگ (Slug)"
      name="slug"
      required
    >
      <UInput
        v-model="formData.slug"
        placeholder="hotel-name-slug"
        dir="ltr"
        class="w-full"
      />
    </UFormField>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      
    <UFormField label="نوع هتل" name="hotelTypeSlug" required>
        <USelect
          v-model="formData.hotelTypeSlug"
          :items="HOTEL_TYPES"
          placeholder="نوع هتل را انتخاب کنید"
          class="w-full"
        />
      </UFormField> 


      <UFormField label="شهر" name="citySlug" required>
        <USelect
          v-model="formData.citySlug"
          :items="cityOptions"
          placeholder="شهر را انتخاب کنید"
          class="w-full"
        />
      </UFormField>

      <UFormField label="ستاره‌بندی هتل" name="starRating">
        <USelect
          v-model="formData.starRating"
          :items="HOTEL_STARS"
          class="w-full"
        />
      </UFormField>
    </div>

      <UFormField label="توضیحات" name="description">
      <UTextarea
        v-model="formData.description"
        placeholder="توضیحات هتل را وارد کنید"
        :rows="5"
        required
        class="w-full"
      />
    </UFormField>

    <UCheckbox v-model="formData.isActive" label="هتل فعال است" />
  </div>
</template>

<script setup lang="ts">
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import type { City } from "~~/types/cities";
import { HOTEL_TYPES, HOTEL_STARS } from "~/utils/dashboard/hotelOptions";
import { useCities } from "~/composables/dashboard/useCities";

defineProps<{ formData: AdminHotelFormData }>();

const { cities: citiesData } = useCities();

const cityOptions = computed(() => {
  const response = citiesData.value as City[];
  return response.map((city) => ({
    label: city.name,
    value: city.slug,
  }));
});
</script>