<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت خیابان‌ها</h1>
        <p class="mt-1 text-sm text-gray-500">فهرست خیابان‌های شهرها</p>
      </div>
      <div class="flex items-center gap-3">
        <UBadge color="primary" variant="soft" size="lg">
          {{ (meta?.total ?? streets.length).toLocaleString("fa-IR") }} خیابان
        </UBadge>
        <UButton
          icon="i-heroicons-plus"
          color="primary"
          @click="navigateTo('/admin/streets/create')"
        >
          ثبت خیابان جدید
        </UButton>
      </div>
    </div>

    <UCard :ui="{ body: '!p-0' }">
      <template #header>
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
          <UInput
            v-model="search"
            icon="i-heroicons-magnifying-glass"
            placeholder="جستجوی نام خیابان..."
            size="lg"
            class="w-full sm:max-w-xs"
          />
          <USelect
            v-model="selectedCityId"
            :items="cityFilterItems"
            :loading="citiesLoading"
            placeholder="همه شهرها..."
            class="w-full sm:max-w-xs"
            size="lg"
          />
        </div>
      </template>

      <div v-if="loading" class="flex items-center justify-center py-12">
        <DashboardLoadingDot />
      </div>

      <div v-else-if="!streets.length" class="py-16 text-center space-y-3">
        <UIcon
          name="i-heroicons-inbox"
          class="w-12 h-12 mx-auto text-gray-300"
        />
        <p class="text-gray-500">خیابانی یافت نشد</p>
      </div>

      <UTable v-else :data="streets" :columns="columns" class="w-full">
        <template #name-cell="{ row }">
          <span class="font-medium text-gray-900">{{ row.original.name }}</span>
        </template>

        <template #city-cell="{ row }">
          <span class="text-sm text-gray-700">
            {{ row.original.city?.name ?? "—" }}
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
              @click="navigateTo(`/admin/streets/${row.original.id}/edit`)"
            />
            <UButton
              icon="i-heroicons-trash"
              size="sm"
              color="error"
              variant="soft"
              aria-label="حذف"
              :loading="deletingId === row.original.id"
              @click="deleteStreet(row.original.id)"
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
import type { Street } from "~~/types/streets";
import { useCityOptions } from "~/composables/dashboard/useCityOptions";
import { useStreets } from "~/composables/dashboard/useStreets";

definePageMeta({ layout: "admin" });

const columns: TableColumn<Street>[] = [
  { accessorKey: "name", header: "نام خیابان" },
  { accessorKey: "city", header: "شهر" },
  { accessorKey: "actions", header: "عملیات" },
];

const toast = useToast();

const {
  streets,
  meta,
  links,
  loading,
  search,
  selectedCityId,
  deletingId,
  fetchError,
  goToPage,
  deleteStreet: removeStreet,
} = useStreets();

const {
  items: cityOptions,
  loading: citiesLoading,
} = useCityOptions();

const cityFilterItems = computed(() => [
  { label: "همه شهرها", value: "all" as const },
  ...cityOptions.value,
]);

watch(fetchError, (value) => {
  if (value) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت لیست خیابان‌ها",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  }
});

const deleteStreet = async (id: number) => {
  if (deletingId.value !== null) return;

  const confirmed = confirm("آیا از حذف این خیابان اطمینان دارید؟");
  if (!confirmed) return;

  const success = await removeStreet(id);

  if (!success) {
    toast.add({
      title: "خطا",
      description: "خطا در حذف خیابان. ممکن است خیابان به هتلی متصل باشد.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "خیابان با موفقیت حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>
