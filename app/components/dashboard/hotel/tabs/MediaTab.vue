<template>
  <div class="space-y-6">
    <div class="flex items-center gap-3">
      <div
        class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950 dark:text-primary-400"
      >
        <UIcon name="i-heroicons-photo" class="size-5" />
      </div>
      <div>
        <h3 class="text-base font-semibold text-gray-900">گالری تصاویر</h3>
        <p class="text-xs text-gray-500">
          تصاویر نمایشی هتل را انتخاب، دسته‌بندی و ثبت کنید
        </p>
      </div>

      <UButton
        icon="i-heroicons-folder-open"
        color="primary"
        variant="soft"
        size="sm"
        class="mr-auto"
        @click="navigateTo('/admin/gallery-categories')"
      >
        مدیریت دسته‌بندی گالری
      </UButton>
    </div>

    <UAlert
      v-if="!hotelId"
      color="warning"
      variant="soft"
      icon="i-heroicons-exclamation-triangle"
      title="ابتدا هتل را ذخیره کنید"
      description="برای ثبت تصاویر گالری، لازم است هتل ایجاد شده باشد تا تصاویر به آن متصل شوند."
    />

    <template v-else>
      <GalleryUpload
        ref="galleryUploadRef"
        :category-items="categoryItems"
        :categories-loading="categoriesLoading"
        :submitting="submitting"
        @submit="handleUpload"
      />

      <input
        ref="replaceFileInput"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        class="hidden"
        @change="handleReplaceFileChange"
      />

      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <h4 class="text-sm font-semibold text-gray-900">تصاویر ثبت‌شده</h4>
            <UBadge color="neutral" variant="soft" size="sm">
              {{ totalItems.toLocaleString("fa-IR") }} تصویر
            </UBadge>
          </div>

          <UButton
            icon="i-heroicons-arrow-path"
            color="neutral"
            variant="ghost"
            size="sm"
            :loading="galleryLoading"
            :disabled="
              submitting ||
              deletingId !== null ||
              updatingId !== null ||
              replacingId !== null
            "
            @click="() => refreshGallery()"
          >
            بروزرسانی
          </UButton>
        </div>

        <div v-if="galleryLoading" class="flex items-center justify-center py-10">
          <DashboardLoadingDot />
        </div>

        <div v-else-if="galleryError" class="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center space-y-3">
          <p class="text-sm text-amber-800">{{ galleryError }}</p>
          <UButton
            icon="i-heroicons-arrow-path"
            color="primary"
            variant="soft"
            size="sm"
            @click="() => refreshGallery()"
          >
            تلاش مجدد
          </UButton>
        </div>

        <div
          v-else-if="!mediaItems.length"
          class="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 py-14 text-center"
        >
          <UIcon name="i-heroicons-photo" class="size-12 text-gray-300" />
          <p class="text-sm font-medium text-gray-600">تصویری ثبت نشده</p>
          <p class="text-xs text-gray-500">
            پس از ثبت، تصاویر اینجا نمایش داده می‌شوند.
          </p>
        </div>

        <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          <div
            v-for="item in mediaItems"
            :key="item.id"
            class="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
          >
            <div class="relative aspect-[4/3] bg-gray-100">
              <img
                :src="item.url"
                :alt="item.name"
                class="h-full w-full object-cover"
                loading="lazy"
              />
       
              <div
                v-if="
                  deletingId === item.id ||
                  updatingId === item.id ||
                  replacingId === item.id
                "
                class="absolute inset-0 flex items-center justify-center bg-slate-900/35"
              >
                <UIcon name="i-heroicons-arrow-path" class="size-7 animate-spin text-white" />
              </div>
            </div>

            <div class="space-y-3 p-3">
        
              <UFormField label="تغییر دسته‌بندی" :name="`category-${item.id}`">
                <USelect
                  :model-value="item.category?.id"
                  :items="categoryItems"
                  :loading="categoriesLoading || updatingId === item.id"
                  :disabled="
                    deletingId === item.id ||
                    updatingId === item.id ||
                    replacingId !== null
                  "
                  value-key="value"
                  placeholder="انتخاب دسته‌بندی..."
                  size="sm"
                  class="w-full"
                  @update:model-value="(value) => handleCategoryChange(item, value)"
                />
              </UFormField>

              <div class="flex items-center justify-between gap-2">
                <UButton
                  icon="i-heroicons-camera"
                  color="primary"
                  variant="soft"
                  size="sm"
                  :loading="replacingId === item.id"
                  :disabled="
                    deletingId === item.id ||
                    updatingId === item.id ||
                    (replacingId !== null && replacingId !== item.id)
                  "
                  @click="triggerReplace(item)"
                >
                  تغییر عکس
                </UButton>
                <UButton
                  icon="i-heroicons-trash"
                  color="error"
                  variant="soft"
                  size="sm"
                  :loading="deletingId === item.id"
                  :disabled="updatingId === item.id || replacingId !== null"
                  @click="handleDelete(item)"
                >
                  حذف
                </UButton>
              </div>
            </div>
          </div>
        </div>

        <div
          v-if="meta && meta.last_page > 1"
          class="flex items-center justify-between gap-4 border-t border-gray-100 pt-3"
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
              :disabled="!links?.prev || galleryLoading"
              @click="goToPage(meta.current_page - 1)"
            >
              قبلی
            </UButton>
            <UButton
              trailing-icon="i-heroicons-chevron-left"
              color="neutral"
              variant="outline"
              size="sm"
              :disabled="!links?.next || galleryLoading"
              @click="goToPage(meta.current_page + 1)"
            >
              بعدی
            </UButton>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { PaginationLinks, PaginationMeta } from "~~/types/common/pagination";
import type { GalleryMedia, GalleryMediaListResponse } from "~~/types/hotel-gallery";
import GalleryUpload from "~/components/dashboard/GalleryUpload.vue";
import { useGalleryCategories } from "~/composables/dashboard/useGalleryCategories";
import { useHotelGalleryRepository } from "~~/repositories/dashboard/hotel-gallery.repository";

const props = defineProps<{
  hotelId?: number | null;
}>();

const toast = useToast();
const galleryUploadRef = ref<{ reset: () => void } | null>(null);
const submitting = ref(false);
const deletingId = ref<number | null>(null);
const updatingId = ref<number | null>(null);
const replacingId = ref<number | null>(null);
const replaceFileInput = ref<HTMLInputElement | null>(null);
const replaceTarget = ref<GalleryMedia | null>(null);

const replaceAllowedTypes = ["image/jpeg", "image/png", "image/webp"];
const replaceMaxSize = 4 * 1024 * 1024;

const galleryLoading = ref(false);
const galleryError = ref<string | null>(null);
const mediaItems = ref<GalleryMedia[]>([]);
const meta = ref<PaginationMeta | null>(null);
const links = ref<PaginationLinks | null>(null);
const page = ref(1);

const {
  categories,
  loading: categoriesLoading,
  fetchErrorMessage,
} = useGalleryCategories();

const categoryItems = computed(() =>
  categories.value.map((category) => ({
    label: category.name,
    value: category.id,
  })),
);

const totalItems = computed(() => meta.value?.total ?? mediaItems.value.length);

const {
  list: listGalleryMedia,
  uploadImages,
  uploadSingleImage,
  detach,
  deleteUnused,
  updateCategory,
  remove,
  error: galleryMutationError,
} = useHotelGalleryRepository();

const readErrorMessage = (error: unknown, fallback: string): string => {
  if (!error) return fallback;

  if (typeof error === "string" && error.trim()) return error;

  if (typeof error === "object") {
    const record = error as {
      message?: unknown;
      errors?: Record<string, string[]>;
    };

    if (record.errors) {
      const firstKey = Object.keys(record.errors)[0];
      const firstMessage = firstKey ? record.errors[firstKey]?.[0] : undefined;
      if (firstMessage) return firstMessage;
    }

    if (typeof record.message === "string" && record.message.trim()) {
      return record.message;
    }
  }

  return fallback;
};

const refreshGallery = async (targetPage = page.value): Promise<void> => {
  if (!props.hotelId) {
    mediaItems.value = [];
    meta.value = null;
    links.value = null;
    return;
  }

  galleryLoading.value = true;
  galleryError.value = null;

  const response = await listGalleryMedia(props.hotelId, targetPage);
  galleryLoading.value = false;

  if (!response) {
    const message = readErrorMessage(
      galleryMutationError.value,
      "خطا در دریافت تصاویر گالری.",
    );

    if (mediaItems.value.length) {
      toast.add({
        title: "خطا",
        description: message,
        color: "error",
        icon: "i-heroicons-x-circle",
      });
      return;
    }

    galleryError.value = message;
    return;
  }

  const payload = response as GalleryMediaListResponse;
  mediaItems.value = payload.data ?? [];
  meta.value = payload.meta ?? null;
  links.value = payload.links ?? null;
  page.value = payload.meta?.current_page ?? targetPage;
};

const goToPage = (target: number) => {
  if (!meta.value) return;
  if (target < 1 || target > meta.value.last_page) return;
  if (target === meta.value.current_page) return;
  refreshGallery(target);
};

watch(
  () => props.hotelId,
  (hotelId) => {
    if (hotelId) {
      page.value = 1;
      refreshGallery(1);
    } else {
      mediaItems.value = [];
      meta.value = null;
      links.value = null;
    }
  },
  { immediate: true },
);

const handleUpload = async (payload: {
  galleryCategoryId: number;
  files: File[];
}): Promise<void> => {
  
  debugger;
  if (!props.hotelId || submitting.value || replacingId.value !== null) return;

  submitting.value = true;
  const result = await uploadImages(
    props.hotelId,
    payload.galleryCategoryId,
    payload.files,
  );
  submitting.value = false;

  if (!result) {
    toast.add({
      title: "خطا در ثبت تصاویر",
      description: readErrorMessage(
        galleryMutationError.value,
        "ثبت تصاویر انجام نشد. دوباره تلاش کنید.",
      ),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  galleryUploadRef.value?.reset();
  toast.add({
    title: "ثبت شد",
    description: result.message || "تصاویر با موفقیت به گالری اضافه شدند.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  await refreshGallery(1);
};

const handleCategoryChange = async (
  item: GalleryMedia,
  value: unknown,
): Promise<void> => {
  if (
    !props.hotelId ||
    updatingId.value !== null ||
    deletingId.value !== null ||
    replacingId.value !== null
  ) {
    return;
  }

  const nextCategoryId = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(nextCategoryId)) return;
  if (item.category?.id === nextCategoryId) return;

  updatingId.value = item.id;
  const result = await updateCategory(props.hotelId, item.id, nextCategoryId);
  updatingId.value = null;

  if (!result) {
    toast.add({
      title: "خطا در تغییر دسته‌بندی",
      description: readErrorMessage(
        galleryMutationError.value,
        "تغییر دسته‌بندی انجام نشد.",
      ),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "بروزرسانی شد",
    description: result.message || "دسته‌بندی تصویر با موفقیت تغییر کرد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  await refreshGallery(page.value);
};

const handleDelete = async (item: GalleryMedia): Promise<void> => {
  if (
    !props.hotelId ||
    deletingId.value !== null ||
    updatingId.value !== null ||
    replacingId.value !== null
  ) {
    return;
  }

  const confirmed = confirm("آیا از حذف این تصویر از گالری هتل اطمینان دارید؟");
  if (!confirmed) return;

  deletingId.value = item.id;
  const result = await remove(props.hotelId, item.id);
  deletingId.value = null;

  if (!result) {
    toast.add({
      title: "خطا در حذف تصویر",
      description: readErrorMessage(
        galleryMutationError.value,
        "حذف تصویر انجام نشد.",
      ),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "حذف شد",
    description: result.message || "تصویر با موفقیت حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  const nextPage =
    mediaItems.value.length === 1 && page.value > 1 ? page.value - 1 : page.value;
  await refreshGallery(nextPage);
};

const triggerReplace = (item: GalleryMedia): void => {
  if (
    replacingId.value !== null ||
    deletingId.value !== null ||
    updatingId.value !== null
  ) {
    return;
  }

  replaceTarget.value = item;
  replaceFileInput.value?.click();
};

const replaceGalleryImage = async (
  item: GalleryMedia,
  file: File,
): Promise<void> => {
  if (!props.hotelId || replacingId.value !== null) return;

  const categoryId = item.category?.id;
  if (!categoryId) {
    toast.add({
      title: "دسته‌بندی مشخص نیست",
      description: "برای تغییر عکس ابتدا دسته‌بندی تصویر را انتخاب کنید.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  replacingId.value = item.id;

  const uploaded = await uploadSingleImage(props.hotelId, categoryId, file);
  const uploadedMedia = uploaded?.data;

  if (
    !uploadedMedia ||
    Array.isArray(uploadedMedia) ||
    typeof uploadedMedia.id !== "number"
  ) {
    const message = readErrorMessage(
      galleryMutationError.value,
      "ثبت تصویر جدید انجام نشد.",
    );
    replacingId.value = null;
    toast.add({
      title: "خطا در تغییر عکس",
      description: message,
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  const detached = await detach(props.hotelId, item.id);
  if (!detached) {
    const message = readErrorMessage(
      galleryMutationError.value,
      "حذف تصویر قبلی انجام نشد.",
    );

    await detach(props.hotelId, uploadedMedia.id);
    await deleteUnused(uploadedMedia.id);

    replacingId.value = null;
    toast.add({
      title: "خطا در تغییر عکس",
      description: message,
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    await refreshGallery(page.value);
    return;
  }

  await deleteUnused(item.id);

  replacingId.value = null;
  toast.add({
    title: "تغییر یافت",
    description: "تصویر گالری با موفقیت تغییر کرد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  await refreshGallery(page.value);
};

const handleReplaceFileChange = async (event: Event): Promise<void> => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = "";

  const target = replaceTarget.value;
  replaceTarget.value = null;

  if (!file || !target || !props.hotelId || replacingId.value !== null) return;

  if (!replaceAllowedTypes.includes(file.type)) {
    toast.add({
      title: "فرمت نامعتبر",
      description: "فقط تصاویر JPG، PNG یا WebP مجاز هستند.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  if (file.size > replaceMaxSize) {
    toast.add({
      title: "حجم نامعتبر",
      description: "حجم تصویر نباید بیشتر از ۴ مگابایت باشد.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  await replaceGalleryImage(target, file);
};

watch(fetchErrorMessage, (message) => {
  if (message && props.hotelId) {
    toast.add({
      title: "خطا در دریافت دسته‌بندی‌ها",
      description: message,
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  }
});
</script>
