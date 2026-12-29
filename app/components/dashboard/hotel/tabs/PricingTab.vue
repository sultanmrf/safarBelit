<template>
  <div class="space-y-6">
    <div>
      <h3 class="text-base font-semibold mb-4">مشخصات کلی</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="سال ساخت" name="yearBuilt">
          <UInput
            v-model.number="formData.yearBuilt"
            type="number"
            min="1"
            placeholder="مثال: ۱۴۰۰"
            class="w-full"
          />
        </UFormField>

        <UFormField label="سال بازسازی" name="yearRenovated">
          <UInput
            v-model.number="formData.yearRenovated"
            type="number"
            min="1"
            placeholder="اختیاری"
            class="w-full"
          />
        </UFormField>

        <UFormField label="تعداد طبقات" name="floorCount">
          <UInput
            v-model.number="formData.floorCount"
            type="number"
            min="1"
            placeholder="تعداد طبقات"
            class="w-full"
          />
        </UFormField>

        <UFormField label="تعداد اتاقها" name="totalRooms">
          <UInput
            v-model.number="formData.totalRooms"
            type="number"
            min="1"
            placeholder="تعداد اتاقها"
            class="w-full"
          />
        </UFormField>

        <UFormField label="ترتیب نمایش" name="sortOrder">
          <UInput
            v-model.number="formData.sortOrder"
            type="number"
            min="0"
            class="w-full"
          />
        </UFormField>

        <UFormField label="منوی غذایی" name="foodMenu">
          <USelect
            v-model="formData.foodMenu"
            :items="HOTEL_FOOD_MENU_OPTIONS"
            placeholder="منوی غذایی را انتخاب کنید"
            class="w-full"
          />
        </UFormField>
      </div>
    </div>

    <USeparator />

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <UCheckbox v-model="formData.isHunt" label="هتل شکار است" />
      <UCheckbox v-model="formData.isActive" label="هتل فعال است" />
      <UCheckbox v-model="formData.isPublished" label="هتل منتشر شده است" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import { HOTEL_FOOD_MENU_OPTIONS } from "~/utils/dashboard/hotelOptions";

defineProps<{ formData: AdminHotelFormData }>();
</script>
