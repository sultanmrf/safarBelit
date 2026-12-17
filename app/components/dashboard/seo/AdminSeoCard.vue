<template>
  <UCard>
    <div class="relative space-y-6">
      <div
        v-if="seoLoading"
        class="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-default/70"
      >
        <UIcon
          name="i-heroicons-arrow-path"
          class="size-8 animate-spin text-primary"
        />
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
        v-model="seoForm"
        :meta-title-placeholder="placeholders.metaTitle"
        :meta-description-placeholder="placeholders.metaDescription"
        :canonical-placeholder="placeholders.canonical"
        :og-title-placeholder="placeholders.ogTitle"
        :og-description-placeholder="placeholders.ogDescription"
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

const ownerIdRef = computed(() => props.ownerId);

const {
  form: seoForm,
  isLoading: seoLoading,
  isSaving: isSavingSeo,
  loadError: seoLoadError,
  saveSeo,
  getMutationErrorMessage,
} = useAdminSeo(props.ownerType, ownerIdRef);

const setOgImageFromMedia = (mediaId: number, previewUrl: string) => {
  seoForm.value.og_image_id = mediaId;
  seoForm.value.og_image_preview = previewUrl;
};

defineExpose({
  setOgImageFromMedia,
});

const onSaveSeo = async () => {
  if (isSavingSeo.value) return;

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