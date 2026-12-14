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
        :meta-title-placeholder="seoPlaceholders.metaTitle"
        :meta-description-placeholder="seoPlaceholders.metaDescription"
        :canonical-placeholder="seoPlaceholders.canonical"
        :og-title-placeholder="seoPlaceholders.ogTitle"
        :og-description-placeholder="seoPlaceholders.ogDescription"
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
import DashboardSeoSettingsForm from "~/components/dashboard/seo/SeoSettingsForm.vue";
import { useAdminSeo } from "~/composables/dashboard/useAdminSeo";

const props = defineProps<{
  provinceId: number;
  provinceName?: string;
  provinceSlug?: string;
}>();

const toast = useToast();

const provinceIdRef = computed(() => props.provinceId);

const {
  form: seoForm,
  isLoading: seoLoading,
  isSaving: isSavingSeo,
  loadError: seoLoadError,
  saveSeo,
  getMutationErrorMessage,
} = useAdminSeo("province", provinceIdRef);

const seoPlaceholders = computed(() => {
  const name = props.provinceName?.trim() || "استان";
  const slug = props.provinceSlug?.trim() || "province-slug";

  return {
    metaTitle: `رزرو هتل در استان ${name} | سفر بلیط`,
    metaDescription: `راهنمای سفر و رزرو هتل در استان ${name} با بهترین قیمت`,
    canonical: `https://safarbelit.ir/provinces/${slug}`,
    ogTitle: `رزرو هتل در استان ${name}`,
    ogDescription: `راهنمای سفر و رزرو هتل در استان ${name}`,
  };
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