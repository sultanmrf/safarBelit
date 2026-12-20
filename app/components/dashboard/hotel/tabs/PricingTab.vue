<template>
  <div class="space-y-6">
    <div>
      <h3 class="text-base font-semibold mb-4">قیمت‌گذاری</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="قیمت اصلی (تومان)" name="extra.price" required>
          <UInput
            v-model.number="formData.extra.price"
            type="number"
            min="0"
            placeholder="0"
            class="w-full"
          />
        </UFormField>

        <UFormField label="قیمت تخفیف‌دار" name="extra.discountPrice">
          <UInput
            v-model.number="formData.extra.discountPrice"
            type="number"
            min="0"
            placeholder="اختیاری"
            class="w-full"
          />
        </UFormField>
      </div>

      <p class="text-mokamel text-sm mt-2">
        درصد تخفیف: {{ formData.extra.discountPercentage }}٪
      </p>
    </div>

    <USeparator />

    <div>
      <h3 class="text-base font-semibold mb-4">مشخصات هتل</h3>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <UFormField label="نوع منو غذایی" name="extra.foodMenuType">
          <USelect
            v-model="formData.extra.foodMenuType"
            :items="FOOD_MENU_TYPES"
            placeholder="نوع منو غذایی را انتخاب کنید"
            class="w-full"
          />
        </UFormField>

        <UFormField label="تعداد اتاق‌های هتل" name="totalRooms">
          <UInput
            v-model.number="formData.totalRooms"
            type="number"
            min="1"
            placeholder="تعداد اتاق‌ها"
            class="w-full"
          />
        </UFormField>

        <UFormField label="تعداد طبقات هتل" name="floorCount">
          <UInput
            v-model.number="formData.floorCount"
            type="number"
            min="1"
            placeholder="تعداد طبقات"
            class="w-full"
          />
        </UFormField>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import { FOOD_MENU_TYPES } from "~/utils/dashboard/hotelOptions";

defineProps<{ formData: AdminHotelFormData }>();
</script>