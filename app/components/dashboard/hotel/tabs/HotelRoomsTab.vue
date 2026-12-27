<template>
  <div class="space-y-4">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-3">
        <div
          class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400"
        >
          <UIcon name="i-heroicons-home-modern" class="size-5" />
        </div>
        <div>
          <h3 class="text-base font-semibold text-gray-900">اتاق‌های هتل</h3>
          <p class="text-xs text-gray-500">
            فهرست و مدیریت اتاق‌های مرتبط با این هتل
          </p>
        </div>
      </div>

      <UButton
        icon="i-heroicons-plus"
        color="primary"
        variant="outline"
        :disabled="!hotelId"
        @click="goToCreate"
      >
        افزودن اتاق
      </UButton>
    </div>

    <UAlert
      v-if="!hotelId"
      color="warning"
      variant="soft"
      icon="i-heroicons-exclamation-triangle"
      title="ابتدا هتل را ذخیره کنید"
      description="برای مدیریت اتاق‌ها، هتل باید ایجاد شده و دارای شناسه باشد."
    />

    <template v-else>
      <UAlert
        v-if="listError"
        color="error"
        variant="soft"
        icon="i-heroicons-exclamation-circle"
        :title="listError"
      />

      <div v-if="loading" class="flex justify-center py-12">
        <DashboardLoadingDot />
      </div>

      <div
        v-else-if="!rooms.length"
        class="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 py-16 text-center"
      >
        <UIcon name="i-heroicons-inbox" class="size-12 text-gray-300" />
        <p class="text-sm font-medium text-gray-600">اتاقی ثبت نشده</p>
        <UButton
          icon="i-heroicons-plus"
          color="primary"
          size="sm"
          @click="goToCreate"
        >
          ثبت اولین اتاق
        </UButton>
      </div>

      <div v-else class="space-y-4">
        <UTable :data="rooms" :columns="columns" class="w-full">
          <template #featured-cell="{ row }">
            <img
              v-if="row.original.featured_image?.url"
              :src="row.original.featured_image.url"
              :alt="row.original.name"
              class="size-12 rounded-lg object-cover"
              loading="lazy"
            />
            <span v-else class="text-xs text-gray-400">بدون تصویر</span>
          </template>

          <template #name-cell="{ row }">
            <span class="font-medium text-gray-900">{{
              row.original.name
            }}</span>
          </template>

          <template #capacity-cell="{ row }">
            <span class="text-sm text-gray-700" dir="ltr">
              {{ row.original.base_capacity }}+{{
                row.original.extra_capacity
              }}
            </span>
          </template>

          <template #meal_plans-cell="{ row }">
            <UBadge color="neutral" variant="soft" size="sm">
              {{ (row.original.meal_plans?.length ?? 0).toLocaleString("fa-IR") }}
              پلن
            </UBadge>
          </template>

          <template #is_active-cell="{ row }">
            <UBadge
              :color="row.original.is_active ? 'success' : 'neutral'"
              variant="soft"
              size="sm"
            >
              {{ row.original.is_active ? "فعال" : "غیرفعال" }}
            </UBadge>
          </template>

          <template #actions-cell="{ row }">
            <div class="flex flex-wrap gap-2">
              <UButton
                icon="i-heroicons-pencil-square"
                size="sm"
                color="primary"
                variant="soft"
                aria-label="ویرایش"
                @click="goToEdit(row.original.id)"
              />
              <UButton
                icon="i-heroicons-power"
                size="sm"
                :color="row.original.is_active ? 'warning' : 'success'"
                variant="soft"
                aria-label="تغییر وضعیت"
                :loading="togglingId === row.original.id"
                @click="toggleRoomActive(row.original)"
              />
              <UButton
                icon="i-heroicons-trash"
                size="sm"
                color="error"
                variant="soft"
                aria-label="حذف"
                :loading="deletingId === row.original.id"
                @click="confirmDelete(row.original)"
              />
            </div>
          </template>
        </UTable>

        <div
          v-if="meta && meta.last_page > 1"
          class="flex items-center justify-between gap-4 border-t border-gray-100 pt-3"
        >
          <p class="text-sm text-gray-500">
            صفحه {{ meta.current_page.toLocaleString("fa-IR") }} از
            {{ meta.last_page.toLocaleString("fa-IR") }}
          </p>
          <div class="flex gap-2">
            <UButton
              icon="i-heroicons-chevron-right"
              color="neutral"
              variant="outline"
              size="sm"
              :disabled="!links?.prev"
              @click="goToPage(meta.current_page - 1)"
            >
              قبلی
            </UButton>
            <UButton
              trailing-icon="i-heroicons-chevron-left"
              color="neutral"
              variant="outline"
              size="sm"
              :disabled="!links?.next"
              @click="goToPage(meta.current_page + 1)"
            >
              بعدی
            </UButton>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import type { AdminRoom } from "~~/types/hotel/admin-room";
import { useHotelRooms } from "~/composables/dashboard/useHotelRooms";

const props = defineProps<{
  hotelId?: number;
}>();

const toast = useToast();
const togglingId = ref<number | null>(null);

const {
  rooms,
  meta,
  links,
  loading,
  listError,
  mutationError,
  deletingId,
  patchRoom,
  deleteRoom,
  goToPage,
} = useHotelRooms(() => props.hotelId);

const columns: TableColumn<AdminRoom>[] = [
  { accessorKey: "featured", header: "تصویر" },
  { accessorKey: "name", header: "نام اتاق" },
  { accessorKey: "capacity", header: "ظرفیت" },
  { accessorKey: "meal_plans", header: "پلن‌ها" },
  { accessorKey: "is_active", header: "وضعیت" },
  { accessorKey: "actions", header: "عملیات" },
];

const goToCreate = () => {
  if (!props.hotelId) return;
  navigateTo(`/admin/hotels/${props.hotelId}/rooms/create`);
};

const goToEdit = (roomId: number) => {
  if (!props.hotelId) return;
  navigateTo(`/admin/hotels/${props.hotelId}/rooms/${roomId}/edit`);
};

const toggleRoomActive = async (room: AdminRoom) => {
  togglingId.value = room.id;
  const ok = await patchRoom(room.id, { is_active: !room.is_active });
  togglingId.value = null;

  if (!ok) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "تغییر وضعیت ناموفق بود",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "وضعیت اتاق به‌روز شد",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};

const confirmDelete = async (room: AdminRoom) => {
  const ok = await deleteRoom(room.id);
  if (!ok) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "حذف اتاق ناموفق بود",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "اتاق حذف شد",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>