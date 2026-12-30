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
      <UTabs
        v-if="isEditing"
        v-model="activeTab"
        :items="tabs"
        dir="rtl"
         :ui="{
          list: 'min-h-[50px] h-[50px] items-stretch',
          trigger: 'h-full min-h-[42px] px-4',
        }"
      >
        <template #content="{ item }">
          <div class="pt-5">
            <template v-if="item.value === 'info'">
              <div class="space-y-8">
                <BasicInfoTab :form-data="formData" />
                <USeparator />
                <HotelDetailsTab :form-data="formData" />
                <USeparator />
                <LocationTab :form-data="formData" />
                <HotelFormInfoActions
                  :is-editing="isEditing"
                  :loading="isSubmitting"
                  @submit="submit"
                />
              </div>
            </template>
            <MediaTab
              v-else-if="item.value === 'gallery'"
              :hotel-id="formData.id"
            />
            <HotelRoomsTab
              v-else-if="item.value === 'rooms'"
              :hotel-id="formData.id"
            />
            <Policies
              v-else-if="item.value === 'policies'"
              :hotel-id="formData.id"
            />
            <FaqTab
              v-else-if="item.value === 'faqs'"
              :hotel-id="formData.id"
            />
            <AmenitiesTab
              v-else-if="item.value === 'amenities'"
              :form-data="formData"
              :hotel-id="formData.id"
            />
          </div>
        </template>
      </UTabs>

      <div v-else class="space-y-8">
        <BasicInfoTab :form-data="formData" />
        <USeparator />
        <HotelDetailsTab :form-data="formData" />
        <USeparator />
        <LocationTab :form-data="formData" />
        <HotelFormInfoActions
          :is-editing="isEditing"
          :loading="isSubmitting"
          @submit="submit"
        />
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import type { TabsItem } from "@nuxt/ui";
import type { AdminHotel } from "~~/types/hotel/admin";
import { useHotelForm } from "~/composables/dashboard/useHotelForm";
import { useHotel } from "~/composables/dashboard/useHotel";
import HotelFormInfoActions from "~/components/dashboard/hotel/HotelFormInfoActions.vue";
import BasicInfoTab from "~/components/dashboard/hotel/tabs/BasicInfoTab.vue";
import HotelDetailsTab from "~/components/dashboard/hotel/tabs/PricingTab.vue";
import LocationTab from "~/components/dashboard/hotel/tabs/LocationTab.vue";
import AmenitiesTab from "~/components/dashboard/hotel/tabs/AmenitiesTab.vue";
import MediaTab from "~/components/dashboard/hotel/tabs/MediaTab.vue";
import HotelRoomsTab from "~/components/dashboard/hotel/tabs/HotelRoomsTab.vue";
import Policies from "./tabs/Policies.vue";
import FaqTab from "./tabs/Faq.vue";

const props = defineProps<{
  adminHotel?: AdminHotel | null;
}>();

const isEditing = computed(() => !!props.adminHotel?.id);
const { formData, isSubmitting, buildPayload } = useHotelForm(
  () => props.adminHotel,
);
const { createHotel, updateHotel, mutationError, listError } = useHotel();
const toast = useToast();

const route = useRoute();

const allowedTabs = [
  "info",
  "gallery",
  "rooms",
  "policies",
  "faqs",
  "amenities",
] as const;
const initialTab = route.query.tab;
const activeTab = ref(
  typeof initialTab === "string" &&
    (allowedTabs as readonly string[]).includes(initialTab)
    ? initialTab
    : "info",
);

const tabs: TabsItem[] = [
  {
    value: "info",
    label: "اطلاعات هتل",
    icon: "i-heroicons-information-circle",
  },
  {
    value: "gallery",
    label: "گالری تصاویر",
    icon: "i-heroicons-photo",
  },
  {
    value: "rooms",
    label: "اتاق‌ها",
    icon: "i-heroicons-home-modern",
  },
  {
    value: "policies",
    label: "قوانین",
    icon: "i-heroicons-document-text",
  },
  {
    value: "faqs",
    label: "سؤالات متداول",
    icon: "i-heroicons-question-mark-circle",
  },
  {
    value: "amenities",
    label: "امکانات",
    icon: "i-heroicons-sparkles",
  },
];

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
debugger;
  if (!isEditing.value) {
    navigateTo("/admin/hotels");
  }
};
</script>