<template>
  <UCard>
    <div class="relative space-y-6">
      <div
        v-if="seoLoading"
        class="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-default/70"
      >
        <DashboardLoadingDot/>
      </div>

      <UAlert
        v-if="seoLoadError"
        color="error"
        variant="soft"
        icon="i-heroicons-exclamation-triangle"
        title="خطا در بارگذاری SEO"
        :description="seoLoadError"
      />

      <DashboardSeoSettingsForm
        ref="seoSettingsFormRef"
        v-model="seoForm"
        :meta-title-placeholder="placeholders.metaTitle"
        :meta-description-placeholder="placeholders.metaDescription"
        :canonical-placeholder="placeholders.canonical"
        :og-title-placeholder="placeholders.ogTitle"
        :og-description-placeholder="placeholders.ogDescription"
        :og-image-loading="isUploadingOgImage"
        :og-upload-file="handleOgUpload"
        :og-remove-file="handleOgRemove"
      />
    </div>

    <template #footer>
      <div class="flex items-center justify-end gap-3">
        <UButton
          color="success"
          icon="i-heroicons-check-circle"
          :loading="isSavingSeo"
          :disabled="seoLoading"
          @click="onSaveSeo"
        >
          ذخیره تنظیمات SEO
        </UButton>
      </div>
    </template>
  </UCard>
</template>

<script setup lang="ts">
import type { SeoOwnerType, SeoPlaceholders } from "~~/types/seo";
import DashboardSeoSettingsForm from "~/components/dashboard/seo/SeoSettingsForm.vue";
import { useAdminSeo } from "~/composables/dashboard/useAdminSeo";

const props = defineProps<{
  ownerType: SeoOwnerType;
  ownerId: number;
  placeholders: SeoPlaceholders;
}>();

const toast = useToast();

const seoSettingsFormRef = ref<{
  validateForm: () => Promise<boolean>;
} | null>(null);

const ownerIdRef = computed(() => props.ownerId);

const {
  form: seoForm,
  isLoading: seoLoading,
  isSaving: isSavingSeo,
  isUploadingOgImage,
  loadError: seoLoadError,
  saveSeo,
  uploadOgImage,
  removeOgImage,
  getMutationErrorMessage,
} = useAdminSeo(props.ownerType, ownerIdRef);

const handleOgUpload = async (file: File): Promise<string | null> => {
  const url = await uploadOgImage(file);

  if (!url) {
    toast.add({
      title: "خطا",
      description: getMutationErrorMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return null;
  }

  toast.add({
    title: "موفقیت",
    description: "تصویر OG با موفقیت بارگذاری شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return url;
};

const handleOgRemove = async (): Promise<boolean> => {
  const confirmed = confirm("آیا از حذف تصویر OG اطمینان دارید؟");
  if (!confirmed) return false;

  const removed = await removeOgImage();

  if (!removed) {
    toast.add({
      title: "خطا",
      description: getMutationErrorMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return false;
  }

  toast.add({
    title: "موفقیت",
    description: "تصویر OG حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return true;
};

const onSaveSeo = async () => {
  if (isSavingSeo.value) return;

  const isValid = await seoSettingsFormRef.value?.validateForm();
  if (isValid !== true) return;

  const success = await saveSeo();

  if (!success) {
    toast.add({
      title: "خطا",
      description: getMutationErrorMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "تنظیمات SEO با موفقیت ذخیره شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>