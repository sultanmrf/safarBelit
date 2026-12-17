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

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div class="space-y-4">
        <UFormField label="Meta Title" name="meta_title" required>
          <UInput
            v-model="model.meta_title"
            :placeholder="metaTitlePlaceholder"
            class="w-full"
            size="lg"
          />
        </UFormField>

        <UFormField label="Meta Description" name="meta_description">
          <UTextarea
            v-model="model.meta_description"
            :placeholder="metaDescriptionPlaceholder"
            :rows="4"
            class="w-full"
          />
        </UFormField>

        <UFormField label="Canonical URL" name="canonical_url">
          <UInput
            v-model="model.canonical_url"
            dir="ltr"
            :placeholder="canonicalPlaceholder"
            class="w-full"
            size="lg"
          />
        </UFormField>
      </div>

      <div class="space-y-4">
        <div
          class="flex items-center justify-between gap-4 rounded-lg border border-default bg-elevated/40 px-4 py-3"
        >
          <div class="min-w-0">
            <p class="text-sm font-medium text-gray-900">قابل ایندکس باشد</p>
            <p class="text-xs text-gray-500">اجازه نمایش در نتایج جستجو</p>
          </div>
          <USwitch v-model="model.is_indexable" />
        </div>

        <UFormField label="OG Title" name="og_title">
          <UInput
            v-model="model.og_title"
            :placeholder="ogTitlePlaceholder"
            class="w-full"
            size="lg"
          />
        </UFormField>

        <UFormField label="OG Description" name="og_description">
          <UTextarea
            v-model="model.og_description"
            :placeholder="ogDescriptionPlaceholder"
            :rows="4"
            class="w-full"
          />
        </UFormField>
      </div>

      <div class="space-y-4">
        <div
          class="flex items-center justify-between gap-4 rounded-lg border border-default bg-elevated/40 px-4 py-3"
        >
          <div class="min-w-0">
            <p class="text-sm font-medium text-gray-900">لینک‌ها دنبال شوند</p>
            <p class="text-xs text-gray-500">اجازه دنبال شدن لینک‌ها</p>
          </div>
          <USwitch v-model="model.is_followable" />
        </div>

        <UFormField label="تصویر OG" name="og_image">
          <div class="space-y-3">
            <div
              v-if="model.og_image_preview"
              class="overflow-hidden rounded-lg border border-default"
            >
              <img
                :src="model.og_image_preview"
                alt="پیش‌نمایش تصویر OG"
                class="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div
              v-else
              class="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 bg-gray-50 text-gray-400 dark:border-gray-700 dark:bg-gray-900/50"
            >
              <UIcon name="i-heroicons-photo" class="size-10" />
              <p class="text-xs">تصویری انتخاب نشده</p>
            </div>

            <ClientOnly>
              <input
                ref="ogImageInput"
                type="file"
                accept="image/*"
                class="hidden"
                @change="onOgImageSelected"
              />
            </ClientOnly>

            <UButton
              color="primary"
              variant="outline"
              icon="i-heroicons-photo"
              class="w-full justify-center"
              block
              @click="triggerOgImagePicker"
            >
              انتخاب تصویر
            </UButton>
          </div>
        </UFormField>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SeoAdminFormState } from "~~/types/seo";

const model = defineModel<SeoAdminFormState>({ required: true });

withDefaults(
  defineProps<{
    metaTitlePlaceholder?: string;
    metaDescriptionPlaceholder?: string;
    canonicalPlaceholder?: string;
    ogTitlePlaceholder?: string;
    ogDescriptionPlaceholder?: string;
  }>(),
  {
    metaTitlePlaceholder: "عنوان متا برای نتایج جستجو",
    metaDescriptionPlaceholder: "توضیح کوتاه برای موتورهای جستجو",
    canonicalPlaceholder: "https://safarbelit.ir/...",
    ogTitlePlaceholder: "عنوان اشتراک‌گذاری در شبکه‌های اجتماعی",
    ogDescriptionPlaceholder: "توضیح نمایش داده‌شده هنگام اشتراک‌گذاری",
  },
);

const ogImageInput = ref<HTMLInputElement | null>(null);
let ogPreviewObjectUrl: string | null = null;

const revokeOgPreviewUrl = () => {
  if (ogPreviewObjectUrl) {
    URL.revokeObjectURL(ogPreviewObjectUrl);
    ogPreviewObjectUrl = null;
  }
};

const triggerOgImagePicker = () => {
  ogImageInput.value?.click();
};

const onOgImageSelected = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;

  revokeOgPreviewUrl();
  ogPreviewObjectUrl = URL.createObjectURL(file);
  model.value.og_image_preview = ogPreviewObjectUrl;
  model.value.og_image_id = null;
  input.value = "";
};

onBeforeUnmount(() => {
  revokeOgPreviewUrl();
});
</script>