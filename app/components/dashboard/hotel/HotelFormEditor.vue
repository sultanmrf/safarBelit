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
              ? `ویرایش ${formData.title || "هتل"}`
              : "اطلاعات هتل جدید را وارد کنید"
          }}
        </p>
      </div>
    </div>

    <UCard>
      <UTabs v-model="activeTab" :items="tabs"  dir="rtl">
        <template #content="{ item }">
          <div class="py-6">
            <component :is="item.component" :form-data="formData" />
          </div>
        </template>
      </UTabs>

      <template #footer>
        <div class="flex items-center justify-between gap-3">
          <div class="text-sm text-gray-500">
            {{ activeTabIndex + 1 }} از {{ tabs.length }}
          </div>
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
import type { Component } from "vue";
import type { Hotel } from "~~/types/hotel";
import { useHotelForm } from "~/composables/dashboard/useHotelForm";
import BasicInfoTab from "~/components/dashboard/hotel/tabs/BasicInfoTab.vue";
import PricingTab from "~/components/dashboard/hotel/tabs/PricingTab.vue";
import LocationTab from "~/components/dashboard/hotel/tabs/LocationTab.vue";
import MediaTab from "~/components/dashboard/hotel/tabs/MediaTab.vue";
import AmenitiesTab from "~/components/dashboard/hotel/tabs/AmenitiesTab.vue";

interface HotelFormTab {
  value: string;
  label: string;
  icon: string;
  component: Component;
}

const props = defineProps<{ hotel?: Hotel | null }>();

const isEditing = computed(() => !!props.hotel?.id);
const { formData, isSubmitting, buildPayload } = useHotelForm(
  () => props.hotel,
);
const toast = useToast();

const tabs: HotelFormTab[] = [
  {
    value: "basic",
    label: "اطلاعات پایه",
    icon: "i-heroicons-information-circle",
    component: markRaw(BasicInfoTab),
  },
  {
    value: "pricing",
    label: "قیمت و مشخصات",
    icon: "i-heroicons-banknotes",
    component: markRaw(PricingTab),
  },
  {
    value: "location",
    label: "موقعیت و زمان",
    icon: "i-heroicons-map",
    component: markRaw(LocationTab),
  },
  {
    value: "media",
    label: "تصاویر و ویدیو",
    icon: "i-heroicons-photo",
    component: markRaw(MediaTab),
  },
  {
    value: "amenities",
    label: "امکانات",
    icon: "i-heroicons-sparkles",
    component: markRaw(AmenitiesTab),
  },
];

const activeTab = ref("basic");
const activeTabIndex = computed(() =>
  tabs.findIndex((tab) => tab.value === activeTab.value),
);

const submit = async () => {
  if (isSubmitting.value) return;
  isSubmitting.value = true;

  try {
    const payload = buildPayload();

    if (isEditing.value) {
      await $fetch(`/api/dashboard/hotels/${formData.value.id}`, {
        method: "PUT",
        body: payload,
      });
    } else {
      await $fetch("/api/dashboard/hotels", {
        method: "POST",
        body: payload,
      });
    }

    toast.add({
      title: "موفقیت",
      description: isEditing.value
        ? "هتل با موفقیت ویرایش شد"
        : "هتل با موفقیت ثبت شد",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    navigateTo("/admin/hotels");
  } catch (err) {
    console.error("خطا در ذخیره هتل:", err);
    toast.add({
      title: "خطا",
      description: "خطا در ذخیره اطلاعات هتل",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  } finally {
    isSubmitting.value = false;
  }
};
</script>
