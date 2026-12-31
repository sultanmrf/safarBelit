<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت استوری‌ها</h1>
        <p class="mt-1 text-sm text-gray-500">مدیریت گروه، کاور و زمان نمایش استوری‌های صفحه اصلی</p>
      </div>
      <div class="flex flex-wrap gap-2">
        
        <UButton icon="i-heroicons-plus" :disabled="busy" @click="navigateTo('/admin/story-groups/create')">
          افزودن گروه استوری
        </UButton>
      </div>
    </div>

    
    <UCard  :ui="{ body: '!p-0' }">
      <template #header>
        <div class="flex items-center justify-between gap-3">
          <UBadge color="neutral" variant="soft">
            {{ (meta?.total ?? items.length).toLocaleString("fa-IR") }} گروه استوری
          </UBadge>
          <UButton icon="i-heroicons-arrow-path" color="neutral" variant="soft" :loading="loading" :disabled="busy" @click="fetchItems()">
            بروزرسانی
          </UButton>
        </div>
      </template>

      <div v-if="loading" class="flex justify-center py-12">
        <DashboardLoadingDot />
      </div>
      <div v-else-if="listError" class="space-y-4 py-12 text-center">
        <p class="text-sm text-gray-600">{{ listError }}</p>
        <UButton icon="i-heroicons-arrow-path" variant="soft" @click="fetchItems()">تلاش مجدد</UButton>
      </div>
      <div v-else-if="!items.length" class="py-16 text-center space-y-3">
        <UIcon name="i-heroicons-inbox" class="size-12 mx-auto text-gray-300" />
        <p class="text-gray-500">گروه استوری ثبت نشده است</p>
      </div>
      <UTable v-else :data="items" :columns="columns" class="w-full">
        <template #cover-cell="{ row }">
          
          <img
            v-if="row.original.cover?.url"
            :src="row.original.cover.url"
            :alt="row.original.title"
            loading="lazy"
            decoding="async"
            class="size-16 rounded-lg object-cover"
          />
          <UIcon v-else name="i-heroicons-photo" class="size-8 text-gray-300" />
        </template>
        <template #is_active-cell="{ row }">
          <UBadge :color="row.original.is_active ? 'success' : 'neutral'" variant="soft">
            {{ row.original.is_active ? "فعال" : "غیرفعال" }}
          </UBadge>
        </template>
        <template #starts_at-cell="{ row }">
          <span dir="ltr" class="text-xs">{{ row.original.starts_at || "—" }}</span>
        </template>
        <template #ends_at-cell="{ row }">
          <span dir="ltr" class="text-xs">{{ row.original.ends_at || "—" }}</span>
        </template>
        <template #actions-cell="{ row }">
          <div class="flex flex-wrap gap-2">
            <UButton icon="i-heroicons-rectangle-stack" size="sm" color="primary" variant="soft" :to="`/admin/story-groups/${row.original.id}/items`">مدیریت آیتم‌ها</UButton>
            <UButton icon="i-heroicons-pencil" size="sm" color="neutral" variant="soft" aria-label="ویرایش" :disabled="busy" @click="navigateTo(`/admin/story-groups/${row.original.id}/edit`)" />
            <UButton icon="i-heroicons-trash" size="sm" color="error" variant="soft" aria-label="حذف" :loading="deletingId === row.original.id" :disabled="busy" @click="confirmDelete(row.original.id)" />
          </div>
        </template>
      </UTable>

      <div v-if="meta && meta.last_page > 1" class="flex justify-center p-4">
        <UPagination :page="query.page" :total="meta.total" :items-per-page="meta.per_page" :disabled="busy" @update:page="goToPage($event)" />
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import type { AdminStoryGroup } from "~~/types/story";
import { useAdminStoryGroups } from "~/composables/dashboard/useAdminStories";

definePageMeta({ layout: "admin" });


const toast = useToast();
const {
  items, meta, query, loading, busy, listError, mutationError,
  deletingId, fetchItems, deleteItem, goToPage,
} = useAdminStoryGroups();

const columns: TableColumn<AdminStoryGroup>[] = [
  { accessorKey: "cover", header: "کاور" },
  { accessorKey: "title", header: "عنوان" },
  { accessorKey: "is_active", header: "وضعیت" },
  { accessorKey: "starts_at", header: "شروع نمایش" },
  { accessorKey: "ends_at", header: "پایان نمایش" },
  { accessorKey: "sort_order", header: "ترتیب" },
  { accessorKey: "actions", header: "عملیات" },
];

const confirmDelete = async (id: number) => {
  if (busy.value || !confirm("آیا از حذف این گروه استوری اطمینان دارید؟ آیتم‌های مرتبط نیز ممکن است حذف شوند.")) return;
  const success = await deleteItem(id);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "گروه استوری حذف شد" : mutationError.value ?? "حذف ناموفق بود", color: success ? "success" : "error" });
};
</script>
