<template>
  <div class="space-y-4">
    <div class="flex items-center gap-3">
      <div
        class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400"
      >
        <UIcon name="i-heroicons-magnifying-glass" class="size-5" />
      </div>
      <div>
        <h3 class="font-semibold text-gray-900">تنظیمات SEO</h3>
        <p class="text-xs text-gray-500">
          اطلاعات سئو و پیش‌نمایش اشتراک‌گذاری را تنظیم کنید.
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-10 lg:items-start">
      <div class="md:col-span-7 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-6 md:gap-y-4">
        <UFormField
          label="Meta Title"
          name="meta_title"
          required
          class="min-w-0 w-full"
          :error="metaTitleError"
        >
          <UInput
            v-model="metaTitle"
            :placeholder="metaTitlePlaceholder"
            class="w-full"
            size="lg"
          />
        </UFormField>

        <UFormField label="OG Title" name="og_title" class="min-w-0 w-full">
          <UInput
            v-model="model.og_title"
            :placeholder="ogTitlePlaceholder"
            class="w-full"
            size="lg"
          />
        </UFormField>

        <UFormField
          label="Meta Description"
          name="meta_description"
          required
          class="min-w-0 w-full"
          :error="metaDescriptionError"
        >
          <UTextarea
            v-model="metaDescription"
            :placeholder="metaDescriptionPlaceholder"
            :rows="4"
            class="w-full"
          />
        </UFormField>

        <UFormField
          label="OG Description"
          name="og_description"
          class="min-w-0 w-full"
        >
          <UTextarea
            v-model="model.og_description"
            :placeholder="ogDescriptionPlaceholder"
            :rows="4"
            class="w-full"
          />
        </UFormField>

        <div
          class="flex min-w-0 items-center justify-between gap-4 rounded-lg border border-default bg-elevated/40 px-4 py-3"
        >
          <div class="min-w-0">
            <p class="text-sm font-medium text-gray-900">قابل ایندکس باشد</p>
            <p class="text-xs text-gray-500">اجازه نمایش در نتایج جستجو</p>
          </div>
          <USwitch v-model="model.is_indexable" />
        </div>

        <div
          class="flex min-w-0 items-center justify-between gap-4 rounded-lg border border-default bg-elevated/40 px-4 py-3"
        >
          <div class="min-w-0">
            <p class="text-sm font-medium text-gray-900">لینک‌ها دنبال شوند</p>
            <p class="text-xs text-gray-500">اجازه دنبال شدن لینک‌ها</p>
          </div>
          <USwitch v-model="model.is_followable" />
        </div>

        <UFormField
          label="Canonical URL"
          name="canonical_url"
          class="min-w-0 w-full md:col-span-2"
        >
          <UInput
            v-model="model.canonical_url"
            dir="ltr"
            :placeholder="canonicalPlaceholder"
            class="w-full"
            size="lg"
          />
        </UFormField>
      </div>

      <div class="md:col-span-3">
        <UFormField label="تصویر OG" name="og_image">
          <ImageUpload
            v-model="model.og_image_preview"
            label="تصویر OG"
            preview-height-class="aspect-[16/9] min-h-30 md:h-[21.2rem] w-full"
            :max-size-bytes="1 * 1024 * 1024"
            :allowed-mime-types="ogMimeTypes"
            :loading="ogImageLoading"
            :upload-file="ogUploadFile"
            :remove-file="ogRemoveFile"
          />
        </UFormField>
     </div>

  </div>
  </div>
</template>

<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import { seoAdminSchema } from "~/validation/seo-admin.schema";
import type { SeoAdminFormState } from "~~/types/seo";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";

const model = defineModel<SeoAdminFormState>({ required: true });

const { validate, setValues } = useForm({
  validationSchema: seoAdminSchema,
  validateOnMount: false,
});

const { value: metaTitle, errorMessage: metaTitleError } =
  useField<string>("meta_title");
const { value: metaDescription, errorMessage: metaDescriptionError } =
  useField<string>("meta_description");

watch(
  () => [model.value.meta_title, model.value.meta_description] as const,
  ([meta_title, meta_description]) => {
    setValues({ meta_title, meta_description }, false);
  },
  { immediate: true },
);

watch(metaTitle, (value) => {
  model.value.meta_title = value ?? "";
});

watch(metaDescription, (value) => {
  model.value.meta_description = value ?? "";
});

const validateForm = async (): Promise<boolean> => {
  setValues(
    {
      meta_title: model.value.meta_title,
      meta_description: model.value.meta_description,
    },
    false,
  );

  const result = await validate();
  return result.valid;
};

defineExpose({ validateForm });

withDefaults(
  defineProps<{
    metaTitlePlaceholder?: string;
    metaDescriptionPlaceholder?: string;
    canonicalPlaceholder?: string;
    ogTitlePlaceholder?: string;
    ogDescriptionPlaceholder?: string;
    ogImageLoading?: boolean;
    ogUploadFile: (file: File) => Promise<string | null>;
    ogRemoveFile: () => Promise<boolean>;
  }>(),
  {
    metaTitlePlaceholder: "عنوان متا برای نتایج جستجو",
    metaDescriptionPlaceholder: "توضیح کوتاه برای موتورهای جستجو",
    canonicalPlaceholder: "https://safarbelit.ir/...",
    ogTitlePlaceholder: "عنوان اشتراک‌گذاری در شبکه‌های اجتماعی",
    ogDescriptionPlaceholder: "توضیح نمایش داده‌شده هنگام اشتراک‌گذاری",
    ogImageLoading: false,
  },
);

const ogMimeTypes = ["image/jpeg", "image/png", "image/webp"];
</script>