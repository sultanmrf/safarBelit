<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت دسته‌بندی گالری</h1>
        <p class="mt-1 text-sm text-gray-500">
          دسته‌بندی‌های مشترک رسانه‌های گالری هتل‌ها
        </p>
      </div>
      <div class="flex items-center gap-3">
        <UBadge color="primary" variant="soft" size="lg">
          {{ categories.length.toLocaleString("fa-IR") }} دسته‌بندی
        </UBadge>
        <UButton
          icon="i-heroicons-plus"
          color="primary"
          :disabled="loading || !!fetchError"
          @click="openCreateModal"
        >
          افزودن دسته‌بندی
        </UButton>
      </div>
    </div>

    <UCard :ui="{ body: '!p-0' }">
      <template #header>
        <UInput
          v-model="search"
          icon="i-heroicons-magnifying-glass"
          placeholder="جستجوی نام یا اسلاگ..."
          size="lg"
          class="w-full sm:max-w-xs"
        />
      </template>

      <div v-if="loading" class="flex items-center justify-center py-12">
        <DashboardLoadingDot />
      </div>

      <div v-else-if="fetchError" class="py-16 text-center space-y-4">
        <UIcon name="i-heroicons-exclamation-triangle" class="size-12 mx-auto text-amber-400" />
        <p class="text-sm text-gray-600">{{ fetchErrorMessage }}</p>
        <UButton
          icon="i-heroicons-arrow-path"
          color="primary"
          variant="soft"
          @click="() => refresh()"
        >
          تلاش مجدد
        </UButton>
      </div>

      <div v-else-if="!filteredCategories.length" class="py-16 text-center space-y-3">
        <UIcon name="i-heroicons-inbox" class="size-12 mx-auto text-gray-300" />
        <p class="text-gray-500">
          {{ search.trim() ? "دسته‌بندی‌ای یافت نشد" : "دسته‌بندی گالری ثبت نشده است" }}
        </p>
      </div>

      <UTable v-else :data="filteredCategories" :columns="columns" class="w-full">
        <template #name-cell="{ row }">
          <span class="font-medium text-gray-900">{{ row.original.name }}</span>
        </template>

        <template #slug-cell="{ row }">
          <span dir="ltr" class="text-sm text-gray-600">{{ row.original.slug }}</span>
        </template>

        <template #sort_order-cell="{ row }">
          <span class="text-sm text-gray-700">
            {{ row.original.sort_order.toLocaleString("fa-IR") }}
          </span>
        </template>

        <template #actions-cell="{ row }">
          <div class="flex gap-2">
            <UButton
              icon="i-heroicons-pencil"
              size="sm"
              color="neutral"
              variant="soft"
              aria-label="ویرایش"
              @click="openEditModal(row.original)"
            />
            <UButton
              icon="i-heroicons-trash"
              size="sm"
              color="error"
              variant="soft"
              aria-label="حذف"
              :loading="deletingId === row.original.id"
              @click="removeCategory(row.original.id)"
            />
          </div>
        </template>
      </UTable>
    </UCard>

    <ClientOnly>
      <GalleryCategoryFormModal
        v-model:open="isModalOpen"
        :category="editingCategory"
      />
    </ClientOnly>

    <UNotifications />
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import type { GalleryCategory } from "~~/types/gallery-category";
import { useGalleryCategories } from "~/composables/dashboard/useGalleryCategories";
import GalleryCategoryFormModal from "~/components/dashboard/gallery-category/GalleryCategoryFormModal.vue";

definePageMeta({ layout: "admin" });

const columns: TableColumn<GalleryCategory>[] = [
  { accessorKey: "name", header: "نام دسته‌بندی" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "sort_order", header: "ترتیب نمایش" },
  { accessorKey: "actions", header: "عملیات" },
];

const toast = useToast();

const {
  categories,
  filteredCategories,
  loading,
  fetchError,
  fetchErrorMessage,
  mutationMessage,
  search,
  deletingId,
  refresh,
  deleteCategory,
} = useGalleryCategories();

watch(fetchErrorMessage, (message) => {
  if (message) {
    toast.add({
      title: "خطا",
      description: message,
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  }
});

const isModalOpen = ref(false);
const editingCategory = ref<GalleryCategory | null>(null);

const openCreateModal = () => {
  editingCategory.value = null;
  isModalOpen.value = true;
};

const openEditModal = (category: GalleryCategory) => {
  editingCategory.value = category;
  isModalOpen.value = true;
};

const removeCategory = async (id: number) => {
  if (deletingId.value !== null) return;

  const confirmed = confirm(
    "آیا از حذف این دسته‌بندی اطمینان دارید؟ تصاویر این دسته بدون دسته‌بندی باقی می‌مانند.",
  );
  if (!confirmed) return;

  const success = await deleteCategory(id);

  if (!success) {
    toast.add({
      title: "خطا",
      description: mutationMessage.value ?? "خطا در حذف دسته‌بندی",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "دسته‌بندی گالری حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>
