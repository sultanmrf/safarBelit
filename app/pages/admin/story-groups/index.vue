<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت استوری‌ها</h1>
        <p class="mt-1 text-sm text-gray-500">مدیریت گروه، کاور و زمان نمایش استوری‌های صفحه اصلی</p>
      </div>
      <div class="flex flex-wrap gap-2">
        
        <UButton icon="i-heroicons-plus" :disabled="busy" @click="openCreateModal">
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
            <UButton icon="i-heroicons-pencil" size="sm" color="neutral" variant="soft" aria-label="ویرایش" :loading="loadingId === row.original.id" :disabled="busy" @click="openEditModal(row.original.id)" />
            <UButton icon="i-heroicons-trash" size="sm" color="error" variant="soft" aria-label="حذف" :loading="deletingId === row.original.id" :disabled="busy" @click="confirmDelete(row.original.id)" />
          </div>
        </template>
      </UTable>

      <div v-if="meta && meta.last_page > 1" class="flex justify-center p-4">
        <UPagination :page="query.page" :total="meta.total" :items-per-page="meta.per_page" :disabled="busy" @update:page="goToPage($event)" />
      </div>
    </UCard>

    <UModal v-model:open="formOpen" :dismissible="!busy" :title="editingId === null ? 'ایجاد گروه استوری' : 'ویرایش گروه استوری'">
      <template #body>
        <form class="space-y-5" @submit.prevent="onSubmit">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <UFormField label="عنوان گروه" name="title" required :error="titleError" class="sm:col-span-2">
              <UInput v-model="title" class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField label="شروع نمایش (اختیاری)" name="starts_at" :error="startsAtError">
              <UInput v-model="startsAt" dir="ltr" placeholder="2027-01-01T00:00:00+03:30" class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField label="پایان نمایش (اختیاری)" name="ends_at" :error="endsAtError">
              <UInput v-model="endsAt" dir="ltr" placeholder="2027-01-02T00:00:00+03:30" class="w-full" :disabled="busy" />
            </UFormField>
            <p class="text-xs text-gray-500 sm:col-span-2">تاریخ و ساعت به میلادی است؛ لحظه پایان در بازه نمایش محسوب نمی‌شود.</p>
            <UFormField name="is_active" class="sm:col-span-2">
              <UCheckbox v-model="isActive" label="گروه فعال باشد" :disabled="busy" />
            </UFormField>
            <UFormField label="ترتیب نمایش" name="sort_order" required :error="sortOrderError">
              <UInput v-model.number="sortOrder" type="number" min="0" dir="ltr" :disabled="busy" class="w-full" />
            </UFormField>
          </div>

          <UFormField label="کاور گروه">
            
            <DashboardImageUpload
              
              :key="`image-${editingId ?? 'new'}`"
              v-model="mediaUrl"
              :loading="isUploadingMedia"
              :disabled="editingId === null || busy"
              disabled-hint="ابتدا گروه استوری را ذخیره کنید"
              :allowed-mime-types="['image/jpeg', 'image/png', 'image/webp']"
              :max-size-bytes="4 * 1024 * 1024"
              :upload-file="handleUpload"
              :remove-file="handleRemove"
            />
            <p class="mt-2 text-xs text-gray-500">برای نمایش عمومی، گروه باید فعال، دارای کاور و حداقل یک آیتم با رسانه معتبر باشد.</p>
          </UFormField>
          <div class="flex justify-end gap-3">
            <UButton type="button" color="neutral" variant="outline" :disabled="busy" @click="formOpen = false">بستن</UButton>
            <UButton type="submit" :loading="isSubmitting" :disabled="busy">
              {{ editingId === null ? "ثبت گروه استوری" : "ذخیره تغییرات" }}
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
import type { AdminStoryGroup, AdminStoryGroupPayload } from "~~/types/story";
import { useAdminStoryGroups } from "~/composables/dashboard/useAdminStories";
import { adminStoryGroupSchema } from "~/validation/admin-story.schema";

definePageMeta({ layout: "admin" });


const toast = useToast();
const {
  items, meta, query, loading, busy, listError, mutationError, isSubmitting,
  isUploadingMedia, deletingId, loadingId, fetchItems, fetchItemById,
  saveItem, deleteItem, uploadMedia, removeMedia, goToPage,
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

const formOpen = ref(false);
const editingId = ref<number | null>(null);
const mediaUrl = ref<string | null>(null);


const toFormValues = (item?: AdminStoryGroup): AdminStoryGroupPayload => ({
  title: item?.title ?? "",
  is_active: item?.is_active ?? false,
  starts_at: item?.starts_at ?? null,
  ends_at: item?.ends_at ?? null,
  sort_order: item?.sort_order ?? 0,
});

const { handleSubmit, resetForm } = useForm<AdminStoryGroupPayload>({
  validationSchema: adminStoryGroupSchema,
  initialValues: toFormValues(),
});
const { value: title, errorMessage: titleError } = useField<string>("title");
const { value: isActive } = useField<boolean>("is_active");
const { value: startsAt, errorMessage: startsAtError } = useField<string | null>("starts_at");
const { value: endsAt, errorMessage: endsAtError } = useField<string | null>("ends_at");
const { value: sortOrder, errorMessage: sortOrderError } = useField<number>("sort_order");

const openCreateModal = () => {
  if (busy.value) return;
  editingId.value = null;
  mediaUrl.value = null;
  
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
  mediaUrl.value = item.cover?.url ?? null;
  
  resetForm({ values: toFormValues(item) });
  formOpen.value = true;
};

const onSubmit = handleSubmit(async (values) => {
  if (busy.value) return;
  
  const creating = editingId.value === null;
  const item = await saveItem(editingId.value, values);
  if (!item) {
    toast.add({ title: "خطا", description: mutationError.value ?? "ذخیره ناموفق بود", color: "error" });
    return;
  }
  editingId.value = item.id;
  if (item.cover !== undefined) mediaUrl.value = item.cover?.url ?? null;
  
  resetForm({ values: toFormValues(item) });
  toast.add({
    title: "موفقیت",
    description: creating ? "گروه استوری ثبت شد؛ اکنون می‌توانید کاور را بارگذاری کنید." : "تغییرات ذخیره شد",
    color: "success",
  });
});

const confirmDelete = async (id: number) => {
  if (busy.value || !confirm("آیا از حذف این گروه استوری اطمینان دارید؟ آیتم‌های مرتبط نیز ممکن است حذف شوند.")) return;
  const success = await deleteItem(id);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "گروه استوری حذف شد" : mutationError.value ?? "حذف ناموفق بود", color: success ? "success" : "error" });
};

const handleUpload = async (file: File): Promise<string | null> => {
  if (editingId.value === null || busy.value) return null;
  const media = await uploadMedia(editingId.value, file);
  if (!media?.url) {
    toast.add({ title: "خطا", description: mutationError.value ?? "بارگذاری ناموفق بود", color: "error" });
    return null;
  }
  toast.add({ title: "موفقیت", description: "کاور ذخیره شد", color: "success" });
  return media.url;
};

const handleRemove = async (): Promise<boolean> => {
  if (editingId.value === null || busy.value || !confirm("کاور گروه حذف شود؟")) return false;
  const success = await removeMedia(editingId.value);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "کاور حذف شد" : mutationError.value ?? "حذف ناموفق بود", color: success ? "success" : "error" });
  return success;
};
</script>
