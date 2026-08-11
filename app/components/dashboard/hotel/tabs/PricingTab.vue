<template>
  <div class="space-y-6">
    <div>
      <h3 class="text-base font-semibold mb-4">قیمت‌گذاری</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="قیمت اصلی (تومان)" name="price" required>
          <UInput
            v-model.number="formData.price"
            type="number"
            min="0"
            placeholder="0"
            class="w-full"
          />
        </UFormField>

        <UFormField label="قیمت تخفیف‌دار" name="discountPrice">
          <UInput
            v-model.number="formData.discountPrice"
            type="number"
            min="0"
            placeholder="اختیاری"
            class="w-full"
          />
        </UFormField>
      </div>

      <p class="text-mokamel text-sm mt-2">
        درصد تخفیف: {{ formData.discountPercentage }}٪
      </p>
    </div>

    <USeparator />

    <div>
      <h3 class="text-base font-semibold mb-4">مشخصات هتل</h3>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <UFormField label="نوع منو غذایی" name="foodMenuType">
          <USelect
            v-model="formData.foodMenuType"
            :items="FOOD_MENU_TYPES"
            placeholder="نوع منو غذایی را انتخاب کنید"
            class="w-full"
          />
        </UFormField>

        <UFormField label="تعداد اتاق‌های هتل" name="roomCount">
          <UInput
            v-model.number="formData.roomCount"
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

    <USeparator />

    <div>
      <h3 class="text-base font-semibold mb-4">امتیاز و نظرات</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="امتیاز (Rating)" name="rating" required>
          <UInput
            v-model.number="formData.rating"
            type="number"
            min="0"
            max="5"
            step="0.1"
            placeholder="0"
            class="w-full"
          />
        </UFormField>

        <UFormField label="تعداد نظرات" name="reviewCount" required>
          <UInput
            v-model.number="formData.reviewCount"
            type="number"
            min="0"
            placeholder="0"
            class="w-full"
          />
        </UFormField>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Hotel } from "~~/types/hotel";
import { FOOD_MENU_TYPES } from "~/utils/dashboard/hotelOptions";

defineProps<{ formData: Hotel }>();
</script>
