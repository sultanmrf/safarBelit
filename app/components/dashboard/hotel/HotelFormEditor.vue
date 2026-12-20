<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton
        icon="i-heroicons-arrow-right"
        color="neutral"
        variant="ghost"
        @click="navigateTo('/admin/hotels')"
      />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "ویرایش هتل" : "ثبت هتل جدید" }}
        </h1>
        <p class="text-sm text-gray-500 mt-1">
          {{
            isEditing
              ? `ویرایش ${formData.name || "هتل"}`
              : "اطلاعات هتل جدید را وارد کنید"
          }}
        </p>
      </div>
    </div>

    <UCard>
      <div class="space-y-8">
        <BasicInfoTab :form-data="formData" />
        <USeparator />
        <PricingTab :form-data="formData" />
        <USeparator />
        <LocationTab :form-data="formData" />
        <USeparator />
        <MediaTab :form-data="formData" />
        <USeparator />
        <AmenitiesTab :form-data="formData" />
      </div>

      <template #footer>
        <div class="flex items-center justify-end gap-3">
          <div class="flex gap-3">
            <UButton
              color="neutral"
              variant="outline"
              @click="navigateTo('/admin/hotels')"
            >
              انصراف
            </UButton>
            <UButton color="primary" :loading="isSubmitting" @click="submit">
              {{ isEditing ? "بروزرسانی هتل" : "ثبت هتل" }}
            </UButton>
          </div>
        </div>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import type { AdminHotel } from "~~/types/hotel/admin";
import { useHotelForm } from "~/composables/dashboard/useHotelForm";
import { useHotel } from "~/composables/dashboard/useHotel";
import BasicInfoTab from "~/components/dashboard/hotel/tabs/BasicInfoTab.vue";
import PricingTab from "~/components/dashboard/hotel/tabs/PricingTab.vue";
import LocationTab from "~/components/dashboard/hotel/tabs/LocationTab.vue";
import MediaTab from "~/components/dashboard/hotel/tabs/MediaTab.vue";
import AmenitiesTab from "~/components/dashboard/hotel/tabs/AmenitiesTab.vue";

const props = defineProps<{
  adminHotel?: AdminHotel | null;
}>();

const isEditing = computed(() => !!props.adminHotel?.id);
const { formData, isSubmitting, buildPayload } = useHotelForm(
  () => props.adminHotel,
);
const { createHotel, updateHotel, mutationError, listError } = useHotel();
const toast = useToast();

const submit = async () => {
  if (isSubmitting.value) return;
  isSubmitting.value = true;

  const payload = buildPayload();

  const saved = isEditing.value
    ? await updateHotel(
        formData.value.id as number,
        payload,
        props.adminHotel ?? null,
      )
    : await createHotel(payload);

  if (!saved) {
    toast.add({
      title: "خطا",
      description:
        mutationError.value ??
        listError.value ??
        "خطا در ذخیره اطلاعات هتل",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    isSubmitting.value = false;
    return;
  }

  toast.add({
    title: "موفقیت",
    description: isEditing.value
      ? "هتل با موفقیت ویرایش شد"
      : "هتل با موفقیت ثبت شد",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  isSubmitting.value = false;
  navigateTo("/admin/hotels");
};
</script>
