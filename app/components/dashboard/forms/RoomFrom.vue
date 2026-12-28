// components/dashboard/forms/RoomForm.vue
<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div class="space-y-4">
      <h3 class="text-lg font-semibold">اطلاعات پایه</h3>

      <UFormField label="انتخاب هتل" name="hotelId">
        <USelect
          v-model="formData.hotelId"
          :items="hotelItems"
          placeholder="هتل را انتخاب کنید"
          required
          class="w-full"
        />
      </UFormField>

      <UFormField label="عنوان اتاق" name="title">
        <UInput
          v-model="formData.title"
          placeholder="مثال: اتاق دو تخته استاندارد"
          required
          class="w-full"
        />
      </UFormField>

      <UFormField label="نوع اتاق" name="type">
        <USelect
          v-model="formData.type"
          :items="roomTypeItems"
          placeholder="نوع اتاق را انتخاب کنید"
          required
          class="w-full"
        />
      </UFormField>
    </div>

    <USeparator />

    <div class="space-y-4">
      <h3 class="text-lg font-semibold">مشخصات فیزیکی</h3>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <UFormField label="ظرفیت (نفر)" name="capacity">
          <UInput
            v-model.number="formData.capacity"
            type="number"
            min="1"
            placeholder="2"
            required
            class="w-full"
          />
        </UFormField>

        <UFormField label="تعداد تخت" name="bedCount">
          <UInput
            v-model.number="formData.bedCount"
            type="number"
            min="1"
            placeholder="2"
            required
            class="w-full"
          />
        </UFormField>

        <UFormField label="متراژ (متر مربع)" name="size">
          <UInput
            v-model.number="formData.size"
            type="number"
            placeholder="25"
            class="w-full"
          />
        </UFormField>
      </div>
    </div>

    <USeparator />

    <div class="space-y-4">
      <h3 class="text-lg font-semibold">قیمت‌گذاری</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormField label="قیمت اصلی (تومان)" name="price">
          <UInput
            :model-value="formatNumber(formData.price)"
            placeholder="500,000"
            required
            class="w-full"
            @update:model-value="formData.price = parseFormattedNumber($event) ?? 0"
          />
        </UFormField>

        <UFormField label="قیمت با تخفیف (تومان)" name="discountedPrice">
          <UInput
            :model-value="formatNumber(formData.discountedPrice)"
            placeholder="450,000"
            class="w-full"
            @update:model-value="
              formData.discountedPrice = parseFormattedNumber($event) ?? undefined
            "
          />
        </UFormField>
      </div>
    </div>

    <USeparator />

    <div class="space-y-4">
      <h3 class="text-lg font-semibold">تصویر</h3>

      <UFormField label="تصویر شاخص اتاق" name="thumbnail">
        <ImageUpload
          v-model="formData.thumbnail"
          :upload-file="uploadFile"
          :remove-file="removeFile"
        />
      </UFormField>
    </div>

    <USeparator />

    <div class="space-y-4">
      <div class="flex justify-between items-center">
        <h3 class="text-lg font-semibold">امکانات اتاق</h3>
        <UButton
          type="button"
          size="sm"
          color="primary"
          variant="soft"
          icon="i-heroicons-plus"
          @click="addAmenity"
        >
          افزودن امکان
        </UButton>
      </div>

      <div class="space-y-3">
        <div
          v-for="(amenity, index) in formData.amenities"
          :key="index"
          class="flex gap-3 items-center"
        >
          <div class="flex-1">
            <UInput
              v-model="formData.amenities[index]"
              placeholder="مثال: تلویزیون LED"
              class="w-full"
            />
          </div>
          <UButton
            type="button"
            color="error"
            variant="soft"
            icon="i-heroicons-trash"
            @click="formData.amenities.splice(index, 1)"
          />
        </div>
      </div>

      <p
        v-if="formData.amenities.length === 0"
        class="text-sm text-gray-500 text-center py-4"
      >
        هیچ امکاناتی ثبت نشده است
      </p>
    </div>

    <USeparator />

    <div class="space-y-4">
      <UCheckbox v-model="formData.isAvailable" label="اتاق فعال است" />
    </div>

    <div class="flex gap-3 justify-end">
      <UButton
        type="button"
        color="neutral"
        variant="outline"
        @click="$emit('cancel')"
      >
        انصراف
      </UButton>
      <UButton type="submit" color="primary">
        {{ editingRoom ? "بروزرسانی اتاق" : "افزودن اتاق" }}
      </UButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import ImageUpload from "../ImageUpload.vue";
import type { Room, RoomType } from "~~/types/room";
import type { AdminHotel } from "~~/types/hotel/admin";
import { ROOM_TYPE_LABELS } from "~~/types/room";
import { usePendingImageUploadHandlers } from "~/composables/dashboard/usePendingImageUploadHandlers";

const props = defineProps<{
  room?: Room | null;
  hotels: AdminHotel[];
}>();

const emit = defineEmits<{
  submit: [room: Room];
  cancel: [];
}>();

const { uploadFile, removeFile } =
  usePendingImageUploadHandlers("تصویر شاخص اتاق");

const roomTypeItems = Object.entries(ROOM_TYPE_LABELS).map(
  ([value, label]) => ({
    label,
    value: value as RoomType,
  }),
);

const hotelItems = computed(() =>
  props.hotels.map((h) => ({ label: h.name, value: h.id })),
);

const editingRoom = computed(() => props.room);

const createDefaultFormData = (): Room => ({
  id: 0,
  hotelId: 0,
  title: "",
  type: "double",
  thumbnail: "",
  price: 0,
  discountedPrice: undefined,
  bedCount: 2,
  capacity: 2,
  size: undefined,
  amenities: [],
  isAvailable: true,
});

const formData = ref<Room>(createDefaultFormData());

watch(
  () => props.room,
  (newRoom) => {
    formData.value = newRoom
      ? { ...createDefaultFormData(), ...newRoom }
      : createDefaultFormData();
  },
  { immediate: true },
);

const addAmenity = () => {
  formData.value.amenities.push("");
};

const handleSubmit = () => {
  const cleanedAmenities = formData.value.amenities.filter((a) => a.trim());
  emit("submit", { ...formData.value, amenities: cleanedAmenities });
};
</script>
