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
        @click="openCreateModal"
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
          <span dir="ltr" class="text-xs">{{ row.original.starts_at || "—" }}</span>
        </template>
        <template #ends_at-cell="{ row }">
          <span dir="ltr" class="text-xs">{{ row.original.ends_at || "—" }}</span>
        </template>
        <template #actions-cell="{ row }">
          <div class="flex flex-wrap gap-2">
            <UButton icon="i-heroicons-pencil" size="sm" color="neutral" variant="soft" aria-label="ویرایش" :loading="loadingId === row.original.id" :disabled="busy" @click="openEditModal(row.original.id)" />
            <UButton icon="i-heroicons-power" size="sm" color="info" variant="soft" aria-label="تغییر وضعیت" :loading="togglingId === row.original.id" :disabled="busy" @click="changeStatus(row.original)" />
            <UButton icon="i-heroicons-trash" size="sm" color="error" variant="soft" aria-label="حذف" :loading="deletingId === row.original.id" :disabled="busy" @click="removeBanner(row.original.id)" />
          </div>
        </template>
      </UTable>

      <div v-if="meta && meta.last_page > 1" class="flex justify-center p-4">
        <UPagination v-model:page="query.page" :total="meta.total" :items-per-page="meta.per_page" :disabled="busy || loading" />
      </div>
    </UCard>

    <UModal v-model:open="formOpen" :dismissible="!busy" :title="editingId === null ? 'ایجاد بنر' : 'ویرایش بنر'">
      <template #body>
        <form id="banner-form-modal" class="space-y-5" @submit.prevent="onSubmit">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <UFormField label="عنوان" name="title" required :error="titleError">
              <UInput v-model="title" class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField label="جایگاه نمایش" name="placement" required :error="placementError">
              <UInput v-model="placement" dir="ltr" class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField label="لینک مقصد" name="link_url" :error="linkError" class="sm:col-span-2">
              <UInput v-model="linkUrl" dir="ltr" placeholder="https://..." class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField label="شروع نمایش (اختیاری)" name="starts_at" :error="startsAtError">
              <div class="relative">
                <UiDatePicker
                  v-model="startsAtDate"
                  custom-input="#banner-starts-at-input"
                  append-to="#banner-form-modal"
                />
                <UInput
                  id="banner-starts-at-input"
                  :model-value="formatShamsiDate(startsAtDate)"
                  dir="ltr"
                  placeholder="انتخاب تاریخ شمسی"
                  readonly
                  class="w-full"
                >
                  <template #trailing>
                    <UButton
                      v-if="startsAtDate"
                      type="button"
                      icon="i-heroicons-x-mark"
                      color="neutral"
                      variant="link"
                      size="xs"
                      aria-label="پاک کردن تاریخ شروع"
                      :disabled="busy"
                      @click.stop="startsAtDate = ''"
                    />
                  </template>
                </UInput>
              </div>
            </UFormField>
            <UFormField label="پایان نمایش (اختیاری)" name="ends_at" :error="endsAtError">
              <div class="relative">
                <UiDatePicker
                  v-model="endsAtDate"
                  custom-input="#banner-ends-at-input"
                  append-to="#banner-form-modal"
                  :min="startsAtDate || undefined"
                />
                <UInput
                  id="banner-ends-at-input"
                  :model-value="formatShamsiDate(endsAtDate)"
                  dir="ltr"
                  placeholder="انتخاب تاریخ شمسی"
                  readonly
                  class="w-full"
                >
                  <template #trailing>
                    <UButton
                      v-if="endsAtDate"
                      type="button"
                      icon="i-heroicons-x-mark"
                      color="neutral"
                      variant="link"
                      size="xs"
                      aria-label="پاک کردن تاریخ پایان"
                      :disabled="busy"
                      @click.stop="endsAtDate = ''"
                    />
                  </template>
                </UInput>
              </div>
            </UFormField>
            <UFormField label="ترتیب نمایش" name="sort_order" required :error="sortOrderError">
              <UInput v-model.number="sortOrder" type="number" min="0" dir="ltr" class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField name="is_active" class="flex items-end">
              <UCheckbox v-model="isActive" label="بنر فعال باشد" :disabled="busy" />
            </UFormField>
          </div>

          <UFormField label="تصویر بنر">
            <DashboardImageUpload
              :key="editingId ?? 'new'"
              v-model="imageUrl"
              :label="title"
              :loading="isUploadingImage"
              :disabled="editingId === null || busy"
              :allowed-mime-types="['image/webp']"
              :upload-file="handleUploadImage"
              :remove-file="handleRemoveImage"
            />
            <p v-if="editingId === null" class="mt-2 text-xs text-gray-500">ابتدا بنر را ثبت کنید، سپس تصویر را بارگذاری کنید.</p>
          </UFormField>
          <div class="flex justify-end gap-3">
            <UButton type="button" color="neutral" variant="outline" :disabled="busy" @click="formOpen = false">بستن</UButton>
            <UButton type="submit" color="primary" :loading="isSubmitting" :disabled="busy">
              {{ editingId === null ? "ثبت بنر" : "ذخیره تغییرات" }}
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
import type { AdminBanner, AdminBannerPayload } from "~~/types/banner";
import { useAdminBanners } from "~/composables/dashboard/useAdminBanners";
import { adminBannerSchema } from "~/validation/admin-banner.schema";

definePageMeta({ layout: "admin" });

const toast = useToast();
const {
  banners, meta, query, loading, listError, mutationError, refresh, busy,
  isSubmitting, isUploadingImage, deletingId, loadingId, togglingId,
  fetchBannerById, saveBanner, toggleBanner, deleteBanner, uploadImage, removeImage,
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

const formOpen = ref(false);
const editingId = ref<number | null>(null);
const imageUrl = ref<string | null>(null);

const toFormValues = (banner?: AdminBanner): AdminBannerPayload => ({
  title: banner?.title ?? "",
  placement: banner?.placement ?? "",
  link_url: banner?.link_url ?? null,
  is_active: banner?.is_active ?? false,
  sort_order: banner?.sort_order ?? 0,
  starts_at: banner?.starts_at ?? null,
  ends_at: banner?.ends_at ?? null,
});

const { handleSubmit, resetForm } = useForm<AdminBannerPayload>({
  validationSchema: adminBannerSchema,
  initialValues: toFormValues(),
});
const { value: title, errorMessage: titleError } = useField<string>("title");
const { value: placement, errorMessage: placementError } = useField<string>("placement");
const { value: linkUrl, errorMessage: linkError } = useField<string | null>("link_url");
const { value: startsAt, errorMessage: startsAtError } = useField<string | null>("starts_at");
const { value: endsAt, errorMessage: endsAtError } = useField<string | null>("ends_at");

const startsAtDate = computed<string>({
  get: () => toGregorianDate(startsAt.value),
  set: (value) => {
    startsAt.value = toStartOfDayIso(value);
  },
});

const endsAtDate = computed<string>({
  get: () => toGregorianDate(endsAt.value),
  set: (value) => {
    endsAt.value = toEndOfDayIso(value);
  },
});
const { value: sortOrder, errorMessage: sortOrderError } = useField<number>("sort_order");
const { value: isActive } = useField<boolean>("is_active");

const openCreateModal = () => {
  if (busy.value) return;
  editingId.value = null;
  imageUrl.value = null;
  resetForm({ values: toFormValues() });
  formOpen.value = true;
};

const openEditModal = async (id: number) => {
  if (busy.value) return;
  const banner = await fetchBannerById(id);
  if (!banner) {
    toast.add({ title: "خطا", description: mutationError.value ?? "دریافت اطلاعات بنر ناموفق بود", color: "error", icon: "i-heroicons-x-circle" });
    return;
  }
  editingId.value = banner.id;
  imageUrl.value = banner.image?.url ?? null;
  resetForm({ values: toFormValues(banner) });
  formOpen.value = true;
};

const onSubmit = handleSubmit(async (values) => {
  if (busy.value) return;
  const creating = editingId.value === null;
  const banner = await saveBanner(editingId.value, values);
  if (!banner) {
    toast.add({ title: "خطا", description: mutationError.value ?? "ذخیره بنر ناموفق بود", color: "error", icon: "i-heroicons-x-circle" });
    return;
  }
  editingId.value = banner.id;
  if (banner.image !== undefined) imageUrl.value = banner.image?.url ?? null;
  resetForm({ values: toFormValues(banner) });
  toast.add({ title: "موفقیت", description: creating ? "بنر ثبت شد؛ اکنون می‌توانید تصویر را بارگذاری کنید." : "بنر بروزرسانی شد", color: "success", icon: "i-heroicons-check-circle" });
  if (!creating) formOpen.value = false;
});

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

const handleUploadImage = async (file: File): Promise<string | null> => {
  if (editingId.value === null || busy.value) return null;
  const media = await uploadImage(editingId.value, file);
  if (!media?.url) {
    toast.add({ title: "خطا", description: mutationError.value ?? "بارگذاری تصویر ناموفق بود", color: "error" });
    return null;
  }
  toast.add({ title: "موفقیت", description: "تصویر بنر ذخیره شد", color: "success" });
  return media.url;
};

const handleRemoveImage = async (): Promise<boolean> => {
  if (editingId.value === null || busy.value || !confirm("تصویر بنر حذف شود؟")) return false;
  const success = await removeImage(editingId.value);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "تصویر بنر حذف شد" : mutationError.value ?? "حذف تصویر ناموفق بود", color: success ? "success" : "error" });
  return success;
};
</script>
