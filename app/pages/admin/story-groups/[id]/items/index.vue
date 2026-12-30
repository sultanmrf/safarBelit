<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت آیتم‌های استوری</h1>
        <p class="mt-1 text-sm text-gray-500">مدیریت تصویر، ویدیو و ترتیب نمایش آیتم‌های گروه</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton color="neutral" variant="outline" to="/admin/story-groups">بازگشت به گروه‌ها</UButton>
        <UButton icon="i-heroicons-plus" :disabled="busy || !validGroup" @click="openCreateModal">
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
            
            <UButton icon="i-heroicons-pencil" size="sm" color="neutral" variant="soft" aria-label="ویرایش" :loading="loadingId === row.original.id" :disabled="busy" @click="openEditModal(row.original.id)" />
            <UButton icon="i-heroicons-trash" size="sm" color="error" variant="soft" aria-label="حذف" :loading="deletingId === row.original.id" :disabled="busy" @click="confirmDelete(row.original.id)" />
          </div>
        </template>
      </UTable>

      <div v-if="meta && meta.last_page > 1" class="flex justify-center p-4">
        <UPagination :page="query.page" :total="meta.total" :items-per-page="meta.per_page" :disabled="busy" @update:page="goToPage($event)" />
      </div>
    </UCard>

    <UModal v-model:open="formOpen" :dismissible="!busy" :title="editingId === null ? 'ایجاد آیتم استوری' : 'ویرایش آیتم استوری'">
      <template #body>
        <form class="space-y-5" @submit.prevent="onSubmit">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <UFormField label="نوع رسانه" name="media_type" required :error="mediaTypeError">
              <USelect v-model="mediaType" :items="mediaTypeItems" :disabled="busy || !!mediaUrl" class="w-full" />
            </UFormField>
            <UFormField label="مدت نمایش (ثانیه، اختیاری)" name="duration_seconds" :error="durationError">
              <UInput v-model.number="duration" type="number" min="1" dir="ltr" :disabled="busy" class="w-full" />
            </UFormField>
            <UFormField label="لینک مقصد (اختیاری)" name="link_url" :error="linkError" class="sm:col-span-2">
              <UInput v-model="linkUrl" dir="ltr" placeholder="https://..." :disabled="busy" class="w-full" />
            </UFormField>
            <p v-if="mediaUrl" class="text-xs text-gray-500 sm:col-span-2">برای تغییر نوع رسانه، ابتدا رسانه موجود را حذف کنید.</p>
            <UFormField label="ترتیب نمایش" name="sort_order" required :error="sortOrderError">
              <UInput v-model.number="sortOrder" type="number" min="0" dir="ltr" :disabled="busy" class="w-full" />
            </UFormField>
          </div>

          <UFormField label="رسانه آیتم">
            <DashboardVideoUpload
              v-if="savedMediaType === 'video'"
              :key="`video-${editingId ?? 'new'}`"
              v-model="mediaUrl"
              :loading="isUploadingMedia"
              :disabled="editingId === null || busy || mediaType !== savedMediaType"
              disabled-hint="ابتدا آیتم و نوع رسانه را ذخیره کنید"
              :allowed-mime-types="['video/mp4', 'video/webm']"
              :max-size-bytes="50 * 1024 * 1024"
              :upload-file="handleUpload"
              :remove-file="handleRemove"
            />
            
            <DashboardImageUpload
              v-else
              :key="`image-${editingId ?? 'new'}`"
              v-model="mediaUrl"
              :loading="isUploadingMedia"
              :disabled="editingId === null || busy || mediaType !== savedMediaType"
              disabled-hint="ابتدا آیتم استوری را ذخیره کنید"
              :allowed-mime-types="['image/jpeg', 'image/png', 'image/webp']"
              :max-size-bytes="4 * 1024 * 1024"
              :upload-file="handleUpload"
              :remove-file="handleRemove"
            />
            <p v-if="mediaType !== savedMediaType" class="mt-2 text-xs text-gray-500">برای بارگذاری رسانه با نوع جدید، ابتدا تغییرات آیتم را ذخیره کنید.</p>
          </UFormField>
          <div class="flex justify-end gap-3">
            <UButton type="button" color="neutral" variant="outline" :disabled="busy" @click="formOpen = false">بستن</UButton>
            <UButton type="submit" :loading="isSubmitting" :disabled="busy">
              {{ editingId === null ? "ثبت آیتم استوری" : "ذخیره تغییرات" }}
            </UButton>
          </div>
        </form>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import { useField, useForm } from "vee-validate";
import type { AdminStoryItem, AdminStoryItemPayload, StoryMediaType } from "~~/types/story";
import { useAdminStoryItems } from "~/composables/dashboard/useAdminStories";
import { adminStoryItemSchema } from "~/validation/admin-story.schema";

definePageMeta({ layout: "admin", key: route => route.path });

const route = useRoute();
const groupId = Number(route.params.id);
const validGroup = Number.isSafeInteger(groupId) && groupId > 0;
const toast = useToast();
const {
  items, meta, query, loading, busy, listError, mutationError, isSubmitting,
  isUploadingMedia, deletingId, loadingId, fetchItems, fetchItemById,
  saveItem, deleteItem, uploadMedia, removeMedia, goToPage,
} = useAdminStoryItems(groupId);

const columns: TableColumn<AdminStoryItem>[] = [
  { accessorKey: "media", header: "رسانه" },
  { accessorKey: "media_type", header: "نوع رسانه" },
  { accessorKey: "duration_seconds", header: "مدت نمایش" },
  { accessorKey: "link_url", header: "لینک مقصد" },
  { accessorKey: "sort_order", header: "ترتیب" },
  { accessorKey: "actions", header: "عملیات" },
];

const formOpen = ref(false);
const editingId = ref<number | null>(null);
const mediaUrl = ref<string | null>(null);
const savedMediaType = ref<StoryMediaType>("image");
const mediaTypeItems: { label: string; value: StoryMediaType }[] = [
  { label: "تصویر", value: "image" },
  { label: "ویدیو", value: "video" },
];

const toFormValues = (item?: AdminStoryItem): AdminStoryItemPayload => ({
  media_type: item?.media_type ?? "image",
  link_url: item?.link_url ?? null,
  duration_seconds: item?.duration_seconds ?? null,
  sort_order: item?.sort_order ?? 0,
});

const { handleSubmit, resetForm } = useForm<AdminStoryItemPayload>({
  validationSchema: adminStoryItemSchema,
  initialValues: toFormValues(),
});
const { value: mediaType, errorMessage: mediaTypeError } = useField<StoryMediaType>("media_type");
const { value: duration, errorMessage: durationError } = useField<number | null>("duration_seconds");
const { value: linkUrl, errorMessage: linkError } = useField<string | null>("link_url");
const { value: sortOrder, errorMessage: sortOrderError } = useField<number>("sort_order");

const openCreateModal = () => {
  if (busy.value) return;
  editingId.value = null;
  mediaUrl.value = null;
  savedMediaType.value = "image";
  resetForm({ values: toFormValues() });
  formOpen.value = true;
};

const openEditModal = async (id: number) => {
  if (busy.value) return;
  const item = await fetchItemById(id);
  if (!item) {
    toast.add({ title: "خطا", description: mutationError.value ?? "دریافت اطلاعات ناموفق بود", color: "error" });
    return;
  }
  editingId.value = item.id;
  mediaUrl.value = item.media?.url ?? null;
  savedMediaType.value = item.media_type;
  resetForm({ values: toFormValues(item) });
  formOpen.value = true;
};

const onSubmit = handleSubmit(async (values) => {
  if (busy.value) return;
  if (mediaUrl.value && values.media_type !== savedMediaType.value) return;
  const creating = editingId.value === null;
  const item = await saveItem(editingId.value, values);
  if (!item) {
    toast.add({ title: "خطا", description: mutationError.value ?? "ذخیره ناموفق بود", color: "error" });
    return;
  }
  editingId.value = item.id;
  if (item.media !== undefined) mediaUrl.value = item.media?.url ?? null;
  savedMediaType.value = item.media_type;
  resetForm({ values: toFormValues(item) });
  toast.add({
    title: "موفقیت",
    description: creating ? "آیتم استوری ثبت شد؛ اکنون می‌توانید رسانه را بارگذاری کنید." : "تغییرات ذخیره شد",
    color: "success",
  });
});

const confirmDelete = async (id: number) => {
  if (busy.value || !confirm("آیا از حذف این آیتم استوری اطمینان دارید؟")) return;
  const success = await deleteItem(id);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "آیتم استوری حذف شد" : mutationError.value ?? "حذف ناموفق بود", color: success ? "success" : "error" });
};

const handleUpload = async (file: File): Promise<string | null> => {
  if (editingId.value === null || busy.value || mediaType.value !== savedMediaType.value) return null;
  const media = await uploadMedia(editingId.value, file);
  if (!media?.url) {
    toast.add({ title: "خطا", description: mutationError.value ?? "بارگذاری ناموفق بود", color: "error" });
    return null;
  }
  toast.add({ title: "موفقیت", description: "رسانه ذخیره شد", color: "success" });
  return media.url;
};

const handleRemove = async (): Promise<boolean> => {
  if (editingId.value === null || busy.value || !confirm("رسانه آیتم حذف شود؟")) return false;
  const success = await removeMedia(editingId.value);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "رسانه حذف شد" : mutationError.value ?? "حذف ناموفق بود", color: success ? "success" : "error" });
  return success;
};
</script>
