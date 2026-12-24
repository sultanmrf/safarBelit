<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت امکانات</h1>
        <p class="mt-1 text-sm text-gray-500">فهرست امکانات هتل‌ها</p>
      </div>
      <div class="flex items-center gap-3">
        <UBadge color="primary" variant="soft" size="lg">
          {{ (meta?.total ?? amenities.length).toLocaleString("fa-IR") }} امکانات
        </UBadge>
        <UButton
          icon="i-heroicons-plus"
          color="primary"
          @click="navigateTo('/admin/amenities/create')"
        >
          ثبت امکان جدید
        </UButton>
      </div>
    </div>

    <UCard :ui="{ body: '!p-0' }">
      <template #header>
        <UInput
          v-model="search"
          icon="i-heroicons-magnifying-glass"
          placeholder="جستجوی امکان..."
          size="lg"
          class="w-full sm:max-w-xs"
        />
      </template>

      <div v-if="loading" class="flex items-center justify-center py-12">
        <DashboardLoadingDot/>
      </div>

      <div v-else-if="!amenities.length" class="py-16 text-center space-y-3">
        <UIcon
          name="i-heroicons-inbox"
          class="w-12 h-12 mx-auto text-gray-300"
        />
        <p class="text-gray-500">امکانی یافت نشد</p>
      </div>

      <UTable v-else :data="amenities" :columns="columns" class="w-full">
        <template #image-cell="{ row }">
          <img
            v-if="row.original.image_url"
            :src="row.original.image_url"
            :alt="row.original.name"
            class="w-16 h-16 object-cover rounded "
            loading="lazy"
          />
          <span v-else class="text-sm text-gray-400">بدون تصویر</span>
        </template>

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

        <template #category-cell="{ row }">
          <span class="text-sm text-gray-700">
            {{ row.original.category.name }}
          </span>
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
          <div class="flex gap-2">
            <UButton
              icon="i-heroicons-pencil"
              size="sm"
              color="neutral"
              variant="soft"
              @click="
                navigateTo(`/admin/amenities/${row.original.id}/edit`)
              "
            />
            <UButton
              icon="i-heroicons-trash"
              size="sm"
              color="error"
              variant="soft"
              :loading="deletingId === row.original.id"
              @click="deleteAmenity(row.original.id)"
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
import type { Amenities } from "~~/types/amenities";
import { useAmenties } from "~/composables/dashboard/useAmenties";

definePageMeta({ layout: "admin" });

const columns: TableColumn<Amenities>[] = [
  { accessorKey: "name", header: "نام امکان" },
  { accessorKey: "image", header: "تصویر" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "category", header: "دسته‌بندی" },
  { accessorKey: "is_active", header: "وضعیت" },
  { accessorKey: "actions", header: "عملیات" },
];

const toast = useToast();

const {
  amenities,
  meta,
  links,
  loading,
  search,
  deletingId,
  fetchError,
  goToPage,
  deleteAmenity: removeAmenity,
} = useAmenties();

watch(fetchError, (value) => {
  if (value) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت لیست امکانات",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  }
});

const deleteAmenity = async (id: number) => {
  if (deletingId.value !== null) return;

  const confirmed = confirm("آیا از حذف این امکان اطمینان دارید؟");
  if (!confirmed) return;

  const success = await removeAmenity(id);

  if (!success) {
    toast.add({
      title: "خطا",
      description: "خطا در حذف امکان.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "امکان با موفقیت حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>
