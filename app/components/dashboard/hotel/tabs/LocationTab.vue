<template>
  <div class="space-y-6">
    <div>
      <h3 class="text-base font-semibold mb-4">آدرس و پذیرش</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="زمان ورود" name="checkInTime">
          <UInput v-model="formData.checkInTime" type="time" class="w-full" />
        </UFormField>

        <UFormField label="زمان خروج" name="checkOutTime">
          <UInput v-model="formData.checkOutTime" type="time" class="w-full" />
        </UFormField>
      </div>

      <UFormField label="آدرس" name="address" class="mt-4">
        <UInput
          v-model="formData.address"
          placeholder="آدرس هتل"
          class="w-full"
        />
      </UFormField>

      <UFormField label="شناسه خیابان (اختیاری)" name="streetId" class="mt-4">
        <UInput
          v-model.number="formData.streetId"
          type="number"
          min="1"
          placeholder="درصورت وجود خیابان مرتبط"
          class="w-full"
        />
      </UFormField>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AdminHotelFormData } from "~~/types/hotel/admin";

defineProps<{ formData: AdminHotelFormData }>();
</script>
