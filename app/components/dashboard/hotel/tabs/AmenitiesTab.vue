<template>
  <div class="space-y-4">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h3 class="text-base font-semibold text-gray-900">لیست امکانات</h3>
      <UButton
        icon="i-heroicons-plus"
        color="primary"
        :disabled="!hotelId || isLoadingPicker"
        :loading="isLoadingPicker"
        @click="openAddModal"
      >
        ثبت امکانات
      </UButton>
    </div>

    <p
      v-if="!hotelId"
      class="text-sm text-amber-600 bg-amber-50 rounded-lg px-4 py-3"
    >
      برای اتصال امکانات به API، هتل باید ابتدا ثبت شده و دارای شناسه باشد.
    </p>

    <template v-else>
      <div
        v-if="formData.amenities.length === 0"
        class="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 py-12 text-center"
      >
        <UIcon name="i-heroicons-inbox" class="size-10 text-gray-300" />
        <p class="text-sm text-gray-500">امکانی ثبت نشده</p>
      </div>

      <UTable
        v-else
        :data="formData.amenities"
        :columns="columns"
        class="w-full"
      >
        <template #image-cell="{ row }">
          <img
            v-if="row.original.image_url"
            :src="row.original.image_url"
            :alt="row.original.name"
            class="size-12 object-cover rounded-lg"
            loading="lazy"
          />
          <span v-else class="text-xs text-gray-400">بدون تصویر</span>
        </template>

        <template #name-cell="{ row }">
          <span class="font-medium text-gray-900">{{ row.original.name }}</span>
        </template>

        <template #actions-cell="{ row }">
          <UButton
            icon="i-heroicons-trash"
            size="sm"
            color="error"
            variant="soft"
            aria-label="حذف"
            :loading="detachingId === row.original.id"
            :disabled="isSubmitting"
            @click="removeAmenity(row.original.id)"
          />
        </template>
      </UTable>
    </template>

    <ClientOnly>
      <UModal
        v-model:open="isAddModalOpen"
        :ui="{
          content: 'max-h-[90vh] max-w-xl overflow-y-auto',
          body: 'overflow-visible',
        }"
      >
        <template #content>
          <div class="p-6 space-y-5">
            <h2 class="text-xl font-bold text-gray-900">ثبت امکانات</h2>

            <UFormField label="انتخاب امکانات" name="pendingAmenityIds">
              <USelectMenu
                v-model="pendingAmenityIdsModel"
                value-key="value"
                :items="amenitiesOptions"
                multiple
                placeholder="امکانات هتل را انتخاب کنید"
                :search-input="{ placeholder: 'جستجوی امکان...' }"
                class="w-full"
              />
            </UFormField>

            <div class="flex justify-end gap-3">
              <UButton
                type="button"
                color="neutral"
                variant="outline"
                :disabled="isSubmitting"
                @click="closeAddModal"
              >
                انصراف
              </UButton>
              <UButton
                type="button"
                color="primary"
                :loading="isSubmitting"
                :disabled="!hotelId"
                @click="saveAmenities"
              >
                ذخیره
              </UButton>
            </div>
          </div>
        </template>
      </UModal>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import type { Amenities } from "~~/types/amenities";
import { useAmentiesRepository } from "~~/repositories/dashboard/amenties.repository";
import { useHotelAmenityAttachment } from "~/composables/dashboard/useHotelAmenityAttachment";

const props = defineProps<{
  formData: AdminHotelFormData;
  hotelId?: number;
}>();

const toast = useToast();
const amenityRepository = useAmentiesRepository();
const { isSubmitting, mutationError, syncAmenities, detachAmenity } =
  useHotelAmenityAttachment();

const detachingId = ref<number | null>(null);
const isAddModalOpen = ref(false);
const isLoadingPicker = ref(false);
const pickerAmenities = ref<Amenities[]>([]);
const pendingAmenityIds = ref<number[]>([]);

const columns: TableColumn<Amenities>[] = [
  { accessorKey: "image", header: "آیکن" },
  { accessorKey: "name", header: "نام" },
  { accessorKey: "actions", header: "عملیات" },
];

const amenitiesOptions = computed(() =>
  pickerAmenities.value.map((amenity) => ({
    label: amenity.name,
    value: amenity.id,
  })),
);

const pendingAmenityIdsModel = computed({
  get: () => pendingAmenityIds.value,
  set: (value: number[] | number | null | undefined) => {
    if (Array.isArray(value)) {
      pendingAmenityIds.value = value;
      return;
    }
    pendingAmenityIds.value = value != null ? [value] : [];
  },
});

const applyAmenitiesFromIds = (ids: number[]) => {
  const catalog = new Map<number, Amenities>();

  for (const amenity of props.formData.amenities) {
    catalog.set(amenity.id, amenity);
  }
  for (const amenity of pickerAmenities.value) {
    catalog.set(amenity.id, amenity);
  }

  props.formData.amenities = ids
    .map((id) => catalog.get(id))
    .filter((item): item is Amenities => item !== undefined);
  props.formData.amenityIds = [...ids];
};

const ensurePickerCatalog = async () => {
  if (pickerAmenities.value.length > 0) {
    return true;
  }

  isLoadingPicker.value = true;
  const response = await amenityRepository.list({
    page: 1,
    per_page: 100,
  });
  isLoadingPicker.value = false;

  if (!response?.data) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت فهرست امکانات",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return false;
  }

  pickerAmenities.value = response.data;
  return true;
};

const openAddModal = async () => {
  if (!props.hotelId) return;

  const loaded = await ensurePickerCatalog();
  if (!loaded) return;

  pendingAmenityIds.value = [...props.formData.amenityIds];
  isAddModalOpen.value = true;
};

const closeAddModal = () => {
  isAddModalOpen.value = false;
};

const saveAmenities = async () => {
  if (!props.hotelId || isSubmitting.value) return;

  const previousIds = [...props.formData.amenityIds];
  const nextIds = [...new Set(pendingAmenityIds.value)];

  const success = await syncAmenities(props.hotelId, previousIds, nextIds);

  if (!success) {
    toast.add({
      title: "خطا",
      description: mutationError.value,
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  applyAmenitiesFromIds(nextIds);
  closeAddModal();
  toast.add({
    title: "موفقیت",
    description: "امکانات هتل با موفقیت ذخیره شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};

const removeAmenity = async (id: number) => {
  if (!props.hotelId || detachingId.value !== null) return;

  detachingId.value = id;
  const success = await detachAmenity(props.hotelId, id);
  detachingId.value = null;

  if (!success) {
    toast.add({
      title: "خطا",
      description: mutationError.value,
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  props.formData.amenities = props.formData.amenities.filter(
    (item) => item.id !== id,
  );
  props.formData.amenityIds = props.formData.amenityIds.filter(
    (item) => item !== id,
  );
  toast.add({
    title: "موفقیت",
    description: "امکان از هتل جدا شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>