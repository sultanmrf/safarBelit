<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت نوع اقامتگاه</h1>
        <p class="mt-1 text-sm text-gray-500">فهرست انواع هتل و اقامتگاه</p>
      </div>
      <div class="flex items-center gap-3">
        <UBadge color="primary" variant="soft" size="lg">
          {{ (meta?.total ?? hotelTypes.length).toLocaleString("fa-IR") }} نوع
        </UBadge>
        <UButton
          icon="i-heroicons-plus"
          color="primary"
          @click="navigateTo('/admin/typeResidence/create')"
        >
          ثبت نوع جدید
        </UButton>
      </div>
    </div>

    <UCard :ui="{ body: '!p-0' }">
      <template #header>
        <UInput
          v-model="search"
          icon="i-heroicons-magnifying-glass"
          placeholder="جستجو در نام نوع..."
          size="lg"
          class="w-full sm:max-w-xs"
        />
      </template>

      <div v-if="loading" class="flex items-center justify-center py-12">
        <DashboardLoadingDot />
      </div>

      <div v-else-if="!hotelTypes.length" class="py-16 text-center space-y-3">
        <UIcon
          name="i-heroicons-inbox"
          class="w-12 h-12 mx-auto text-gray-300"
        />
        <p class="text-gray-500">نوعی یافت نشد</p>
      </div>

      <UTable v-else :data="hotelTypes" :columns="columns" class="w-full">
        <template #name-cell="{ row }">
          <span class="font-medium text-gray-900">{{ row.original.name }}</span>
        </template>

        <template #slug-cell="{ row }">
          <code
            class="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            dir="ltr"
          >
            {{ row.original.slug }}
          </code>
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

        <template #sort_order-cell="{ row }">
          <span class="text-sm text-gray-700">
            {{ row.original.sort_order.toLocaleString("fa-IR") }}
          </span>
        </template>

        <template #actions-cell="{ row }">
          <div class="flex flex-wrap gap-2">
            <UButton
              icon="i-heroicons-pencil"
              size="sm"
              color="neutral"
              variant="soft"
              aria-label="ویرایش"
              @click="
                navigateTo(`/admin/typeResidence/${row.original.id}/edit`)
              "
            />
            <UButton
              icon="i-heroicons-trash"
              size="sm"
              color="error"
              variant="soft"
              aria-label="حذف"
              :loading="deletingId === row.original.id"
              @click="removeType(row.original.id)"
            />
          </div>
        </template>
      </UTable>

      <div
        v-if="meta && meta.last_page > 1"
        class="flex items-center justify-between gap-4 border-t border-gray-100 px-4 py-3"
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
    </UCard>

    <UNotifications />
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import type { AdminHotelType } from "~~/types/hotel_type";
import { useHotelTypes } from "~/composables/dashboard/useHotelTypes";

definePageMeta({ layout: "admin" });

const columns: TableColumn<AdminHotelType>[] = [
  { accessorKey: "name", header: "نام" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "is_active", header: "وضعیت" },
  { accessorKey: "sort_order", header: "ترتیب" },
  { accessorKey: "actions", header: "عملیات" },
];

const toast = useToast();

const {
  hotelTypes,
  meta,
  links,
  loading,
  search,
  deletingId,
  fetchError,
  goToPage,
  deleteHotelType,
} = useHotelTypes();

watch(fetchError, (value) => {
  if (value) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت لیست انواع اقامتگاه",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  }
});

const removeType = async (id: number) => {
  if (deletingId.value !== null) return;

  const confirmed = confirm("آیا از حذف این نوع اقامتگاه اطمینان دارید؟");
  if (!confirmed) return;

  const success = await deleteHotelType(id);

  if (!success) {
    toast.add({
      title: "خطا",
      description:
        "حذف امکان‌پذیر نیست. احتمالاً هتل‌هایی به این نوع وابسته‌اند.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "نوع اقامتگاه با موفقیت حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>