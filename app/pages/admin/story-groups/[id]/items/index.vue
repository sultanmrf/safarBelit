<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت آیتم‌های استوری</h1>
        <p class="mt-1 text-sm text-gray-500">مدیریت تصویر، ویدیو و ترتیب نمایش آیتم‌های گروه</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton color="neutral" variant="outline" to="/admin/story-groups">بازگشت به گروه‌ها</UButton>
        <UButton icon="i-heroicons-plus" :disabled="busy || !validGroup" @click="navigateTo(`/admin/story-groups/${groupId}/items/create`)">
          افزودن آیتم استوری
        </UButton>
      </div>
    </div>

    <UAlert v-if="!validGroup" color="error" title="شناسه گروه نامعتبر است" />
    <UCard v-else :ui="{ body: '!p-0' }">
      <template #header>
        <div class="flex items-center justify-between gap-3">
          <UBadge color="neutral" variant="soft">
            {{ (meta?.total ?? items.length).toLocaleString("fa-IR") }} آیتم استوری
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
        <p class="text-gray-500">آیتم استوری ثبت نشده است</p>
      </div>
      <UTable v-else :data="items" :columns="columns" class="w-full">
        <template #media-cell="{ row }">
          <UIcon v-if="row.original.media_type === 'video' && row.original.media?.url" name="i-heroicons-video-camera" class="size-8 text-gray-500" />
          <img
            v-else-if="row.original.media?.url"
            :src="row.original.media.url"
            alt="تصویر استوری"
            loading="lazy"
            decoding="async"
            class="size-16 rounded-lg object-cover"
          />
          <UIcon v-else name="i-heroicons-photo" class="size-8 text-gray-300" />
        </template>
        <template #media_type-cell="{ row }">
          {{ row.original.media_type === "video" ? "ویدیو" : "تصویر" }}
        </template>
        <template #link_url-cell="{ row }">
          <span dir="ltr" class="block max-w-48 truncate">{{ row.original.link_url || "—" }}</span>
        </template>
        <template #duration_seconds-cell="{ row }">
          {{ row.original.duration_seconds ?? "—" }}
        </template>
        <template #actions-cell="{ row }">
          <div class="flex flex-wrap gap-2">
            
            <UButton icon="i-heroicons-pencil" size="sm" color="neutral" variant="soft" aria-label="ویرایش" :disabled="busy" @click="navigateTo(`/admin/story-groups/${groupId}/items/${row.original.id}/edit`)" />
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
import type { AdminStoryItem } from "~~/types/story";
import { useAdminStoryItems } from "~/composables/dashboard/useAdminStories";

definePageMeta({ layout: "admin", key: route => route.path });

const route = useRoute();
const groupId = Number(route.params.id);
const validGroup = Number.isSafeInteger(groupId) && groupId > 0;
const toast = useToast();
const {
  items, meta, query, loading, busy, listError, mutationError,
  deletingId, fetchItems, deleteItem, goToPage,
} = useAdminStoryItems(groupId);

const columns: TableColumn<AdminStoryItem>[] = [
  { accessorKey: "media", header: "رسانه" },
  { accessorKey: "media_type", header: "نوع رسانه" },
  { accessorKey: "duration_seconds", header: "مدت نمایش" },
  { accessorKey: "link_url", header: "لینک مقصد" },
  { accessorKey: "sort_order", header: "ترتیب" },
  { accessorKey: "actions", header: "عملیات" },
];

const confirmDelete = async (id: number) => {
  if (busy.value || !confirm("آیا از حذف این آیتم استوری اطمینان دارید؟")) return;
  const success = await deleteItem(id);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "آیتم استوری حذف شد" : mutationError.value ?? "حذف ناموفق بود", color: success ? "success" : "error" });
};
</script>
