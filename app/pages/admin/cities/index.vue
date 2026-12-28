<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت شهرها</h1>
        <p class="mt-1 text-sm text-gray-500">فهرست شهرها</p>
      </div>
      <div class="flex items-center gap-3">
        <UBadge color="primary" variant="soft" size="lg">
          {{ (meta?.total ?? cities.length).toLocaleString("fa-IR") }} شهر
        </UBadge>
        <UButton
          icon="i-heroicons-plus"
          color="primary"
          @click="navigateTo('/admin/cities/create')"
        >
          ثبت شهر جدید
        </UButton>
      </div>
    </div>

    <UCard :ui="{ body: '!p-0' }">
      <template #header>
        <UInput
          v-model="search"
          icon="i-heroicons-magnifying-glass"
          placeholder="جستجوی نام شهر..."
          size="lg"
          class="w-full sm:max-w-xs"
        />
      </template>

      <div v-if="loading" class="flex items-center justify-center py-12">
        <DashboardLoadingDot />
      </div>

      <div v-else-if="!cities.length" class="py-16 text-center space-y-3">
        <UIcon
          name="i-heroicons-inbox"
          class="w-12 h-12 mx-auto text-gray-300"
        />
        <p class="text-gray-500">شهری یافت نشد</p>
      </div>

      <UTable v-else :data="cities" :columns="columns" class="w-full">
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

        <template #province-cell="{ row }">
          <span class="text-sm text-gray-700">
            {{ row.original.province?.name ?? "—" }}
          </span>
        </template>

        <template #featured-cell="{ row }">
          <div class="flex flex-wrap gap-1">
            <UBadge
              v-if="row.original.is_featured_homepage"
              color="primary"
              variant="soft"
              size="sm"
            >
              صفحه اصلی
            </UBadge>
            <UBadge
              v-if="row.original.is_featured_blog"
              color="secondary"
              variant="soft"
              size="sm"
            >
              مجله
            </UBadge>
            <span
              v-if="
                !row.original.is_featured_homepage &&
                !row.original.is_featured_blog
              "
              class="text-xs text-gray-400"
            >
              —
            </span>
          </div>
        </template>

        <template #actions-cell="{ row }">
          <div class="flex flex-wrap gap-2">
            <UButton
              icon="i-heroicons-pencil"
              size="sm"
              color="neutral"
              variant="soft"
              aria-label="ویرایش"
              @click="navigateTo(`/admin/cities/${row.original.id}/edit`)"
            />
            <UButton
              icon="i-heroicons-magnifying-glass"
              size="sm"
              color="info"
              variant="soft"
              aria-label="تنظیم SEO"
              @click="navigateTo(`/admin/cities/${row.original.id}/seo`)"
            >تنظیم سئو</UButton>
            <UButton
              icon="i-heroicons-trash"
              size="sm"
              color="error"
              variant="soft"
              aria-label="حذف"
              :loading="deletingId === row.original.id"
              @click="deleteCity(row.original.id)"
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
import type { City } from "~~/types/cities";
import { useCities } from "~/composables/dashboard/useCities";

definePageMeta({ layout: "admin" });

const columns: TableColumn<City>[] = [
  { accessorKey: "name", header: "نام شهر" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "province", header: "استان" },
  { accessorKey: "featured", header: "نمایش ویژه" },
  { accessorKey: "actions", header: "عملیات" },
];

const toast = useToast();

const {
  cities,
  meta,
  links,
  loading,
  search,
  deletingId,
  fetchError,
  goToPage,
  deleteCity: removeCity,
} = useCities();

watch(fetchError, (value) => {
  if (value) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت لیست شهرها",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  }
});

const deleteCity = async (id: number) => {
  if (deletingId.value !== null) return;

  const confirmed = confirm("آیا از حذف این شهر اطمینان دارید؟");
  if (!confirmed) return;

  const success = await removeCity(id);

  if (!success) {
    toast.add({
      title: "خطا",
      description: "خطا در حذف شهر. ممکن است شهر دارای هتل یا خیابان باشد.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "شهر با موفقیت حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>