<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت بنرها</h1>
        <p class="mt-1 text-sm text-gray-500">مدیریت تصاویر تبلیغاتی، جایگاه و زمان نمایش</p>
      </div>
      <UButton
        icon="i-heroicons-plus"
        color="primary"
        :disabled="busy || loading"
        @click="navigateTo('/admin/banners/create')"
      >
        افزودن بنر
      </UButton>
    </div>

    <UCard :ui="{ body: '!p-0' }">
      <template #header>
        <div class="flex items-center justify-between gap-3">
          <UBadge color="neutral" variant="soft">
            {{ (meta?.total ?? banners.length).toLocaleString("fa-IR") }} بنر
          </UBadge>
          <UButton icon="i-heroicons-arrow-path" variant="soft" color="neutral" :disabled="busy" :loading="loading" @click="() => refresh()">
            بروزرسانی
          </UButton>
        </div>
      </template>

      <div v-if="loading" class="flex justify-center py-12">
        <DashboardLoadingDot />
      </div>
      <div v-else-if="listError" class="space-y-4 py-12 text-center">
        <p class="text-sm text-gray-600">{{ listError }}</p>
        <UButton icon="i-heroicons-arrow-path" variant="soft" @click="() => refresh()">تلاش مجدد</UButton>
      </div>
      <div v-else-if="!banners.length" class="space-y-3 py-16 text-center">
        <UIcon name="i-heroicons-photo" class="size-12 mx-auto text-gray-300" />
        <p class="text-gray-500">بنری ثبت نشده است</p>
      </div>
      <UTable v-else :data="banners" :columns="columns" class="w-full">
        <template #image-cell="{ row }">
          <img
            v-if="row.original.image?.url"
            :src="row.original.image.url"
            :alt="row.original.title"
            loading="lazy"
            decoding="async"
            class="h-16 w-28 rounded-lg object-cover"
          />
          <UIcon v-else name="i-heroicons-photo" class="size-8 text-gray-300" />
        </template>
        <template #placement-cell="{ row }">
          <span dir="ltr">{{ row.original.placement }}</span>
        </template>
        <template #is_active-cell="{ row }">
          <UBadge :color="row.original.is_active ? 'success' : 'neutral'" variant="soft">
            {{ row.original.is_active ? "فعال" : "غیرفعال" }}
          </UBadge>
        </template>
        <template #starts_at-cell="{ row }">
          <span dir="ltr" class="text-xs">{{ formatShamsiDate(row.original.starts_at) || "—" }}</span>
        </template>
        <template #ends_at-cell="{ row }">
          <span dir="ltr" class="text-xs">{{ formatShamsiDate(row.original.ends_at) || "—" }}</span>
        </template>
        <template #actions-cell="{ row }">
          <div class="flex flex-wrap gap-2">
            <UButton icon="i-heroicons-pencil" size="sm" color="neutral" variant="soft" aria-label="ویرایش" :disabled="busy" @click="navigateTo(`/admin/banners/${row.original.id}/edit`)" />
            <UButton icon="i-heroicons-power" size="sm" color="info" variant="soft" aria-label="تغییر وضعیت" :loading="togglingId === row.original.id" :disabled="busy" @click="changeStatus(row.original)" >تغییر وضعیت</UButton>
            <UButton icon="i-heroicons-trash" size="sm" color="error" variant="soft" aria-label="حذف" :loading="deletingId === row.original.id" :disabled="busy" @click="removeBanner(row.original.id)" />
          </div>
        </template>
      </UTable>

      <div v-if="meta && meta.last_page > 1" class="flex justify-center p-4">
        <UPagination v-model:page="query.page" :total="meta.total" :items-per-page="meta.per_page" :disabled="busy || loading" />
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import type { AdminBanner } from "~~/types/banner";
import { useAdminBanners } from "~/composables/dashboard/useAdminBanners";

definePageMeta({ layout: "admin" });

const toast = useToast();
const {
  banners, meta, query, loading, listError, mutationError, refresh, busy,
  deletingId, togglingId, toggleBanner, deleteBanner,
} = useAdminBanners();

const columns: TableColumn<AdminBanner>[] = [
  { accessorKey: "image", header: "تصویر" },
  { accessorKey: "title", header: "عنوان" },
  { accessorKey: "placement", header: "جایگاه" },
  { accessorKey: "sort_order", header: "ترتیب" },
  { accessorKey: "is_active", header: "وضعیت" },
  { accessorKey: "starts_at", header: "شروع نمایش" },
  { accessorKey: "ends_at", header: "پایان نمایش" },
  { accessorKey: "actions", header: "عملیات" },
];

const changeStatus = async (banner: AdminBanner) => {
  if (busy.value) return;
  const success = await toggleBanner(banner);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "وضعیت بنر بروزرسانی شد" : mutationError.value ?? "تغییر وضعیت ناموفق بود", color: success ? "success" : "error" });
};

const removeBanner = async (id: number) => {
  if (busy.value || !confirm("آیا از حذف این بنر اطمینان دارید؟")) return;
  const success = await deleteBanner(id);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "بنر حذف شد" : mutationError.value ?? "حذف بنر ناموفق بود", color: success ? "success" : "error" });
};
</script>
