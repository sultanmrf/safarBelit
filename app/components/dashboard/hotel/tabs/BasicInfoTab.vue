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

      <UFormField label="نام کامل هتل" name="fullName" required>
        <UInput
          v-model.trim="formData.fullName"
          placeholder="نام کامل هتل را وارد کنید"
          class="w-full"
        />
      </UFormField>

      <UFormField label="اسلاگ" name="slug" required>
        <UInput
          v-model="formData.slug"
          placeholder="hotel-name-slug"
          dir="ltr"
          class="w-full"
        />
      </UFormField>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <UFormField label="نوع هتل" name="hotelTypeId" required>
        <USelect
          v-model="formData.hotelTypeId"
          :items="hotelTypeOptions"
          placeholder="نوع هتل را انتخاب کنید"
          class="w-full"
        />
      </UFormField>

      <UFormField label="شهر" name="cityId" required>
        <USelect
          v-model="formData.cityId"
          :items="cityOptions"
          placeholder="شهر را انتخاب کنید"
          class="w-full"
        />
      </UFormField>

         <UFormField label="خیابان" name="streetId" required>
        <USelect
          v-model="formData.streetId"
          :items="streetOptions"
          placeholder="خیابان را انتخاب کنید"
          class="w-full"
        />
      </UFormField>

      <UFormField label="ستاره هتل" name="starRating">
        <USelect
          v-model="formData.starRating"
          :items="HOTEL_STARS"
          placeholder="ستاره را انتخاب کنید"
          class="w-full"
        />
      </UFormField>
    </div>

    <UFormField label="توضیحات کوتاه" name="shortDescription">
      <UTextarea
        v-model="formData.shortDescription"
        placeholder="توضیحات کوتاه هتل را وارد کنید"
        :rows="3"
        class="w-full"
      />
    </UFormField>

    <UFormField label="توضیحات" name="description">
      <UTextarea
        v-model="formData.description"
        placeholder="توضیحات هتل را وارد کنید"
        :rows="8"
        class="w-full"
      />
    </UFormField>
  </div>
</template>

<script setup lang="ts">
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import { HOTEL_STARS } from "~/utils/dashboard/hotelOptions";
import { useCities } from "~/composables/dashboard/useCities";
import { useActiveHotelTypes } from "~/composables/dashboard/useActiveHotelTypes";
import { useStreets } from "~/composables/dashboard/useStreets";

defineProps<{ formData: AdminHotelFormData }>();

const { cities } = useCities();
const { hotelTypes } = useActiveHotelTypes();
const {streets} = useStreets();

const cityOptions = computed(() =>
  cities.value.map((city) => ({ label: city.name, value: city.id })),
);

const streetOptions = computed(() =>
  streets.value.map((street) => ({ label: street.name, value: street.id })),
);

const hotelTypeOptions = computed(() =>
  hotelTypes.value.map((type) => ({ label: type.name, value: type.id })),
);
</script>
