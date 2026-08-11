<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <UFormField label="نام هتل" name="title" required>
        <UInput
          v-model="formData.title"
          placeholder="نام هتل را وارد کنید"
          class="w-full"
        />
      </UFormField>

      <UFormField label="نوع هتل" name="types">
        <USelect
          v-model="formData.types"
          :items="HOTEL_TYPES"
          placeholder="نوع هتل را انتخاب کنید"
          class="w-full"
        />
      </UFormField>
    </div>

    <UFormField
      label="اسلاگ (Slug)"
      name="slug"
      hint="به صورت خودکار از نام هتل تولید می‌شود"
    >
      <UInput
        v-model="formData.slug"
        placeholder="hotel-name-slug"
        dir="ltr"
        class="w-full"
      />
    </UFormField>

    <UFormField label="توضیحات" name="description">
      <UTextarea
        v-model="formData.description"
        placeholder="توضیحات هتل را وارد کنید"
        :rows="5"
        required
        class="w-full"
      />
    </UFormField>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <UFormField label="شهر" name="city">
        <USelect
          v-model="formData.city"
          :items="HOTEL_CITIES"
          placeholder="شهر را انتخاب کنید"
          class="w-full"
        />
      </UFormField>

      <UFormField label="ستاره‌های هتل" name="stars">
        <USelect v-model="formData.stars" :items="HOTEL_STARS" class="w-full" />
      </UFormField>
    </div>

    <UCheckbox v-model="formData.isAvailable" label="هتل فعال است" />
  </div>
</template>

<script setup lang="ts">
import type { Hotel } from "~~/types/hotel";
import {
  HOTEL_TYPES,
  HOTEL_CITIES,
  HOTEL_STARS,
} from "~/utils/dashboard/hotelOptions";

defineProps<{ formData: Hotel }>();
</script>
