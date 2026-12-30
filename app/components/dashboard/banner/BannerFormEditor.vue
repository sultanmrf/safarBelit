<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton icon="i-heroicons-arrow-right" color="neutral" variant="ghost" aria-label="بازگشت به لیست بنرها"
        :disabled="busy" @click="navigateTo('/admin/banners')" />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "ویرایش بنر" : "ثبت بنر جدید" }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">
          {{ isEditing ? `ویرایش ${title || "بنر"}` : "اطلاعات بنر جدید را وارد کنید" }}
        </p>
      </div>
    </div>

    <form class="space-y-6" @submit.prevent="onSubmit">
      <UCard>
        <div class="space-y-6">
          <div class="flex items-center gap-3">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400">
              <UIcon name="i-heroicons-photo" class="size-5" />
            </div>
            <div>
              <h3 class="font-semibold text-gray-900">اطلاعات بنر</h3>
              <p class="text-xs text-gray-500">
                عنوان، جایگاه نمایش، لینک مقصد و بازهٔ زمانی نمایش بنر را مشخص کنید.
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <UFormField label="عنوان" name="title" required :error="titleError">
              <UInput v-model="title" class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField label="جایگاه نمایش" name="placement" required :error="placementError">
              <USelect v-model="placement" :items="itemsPlacement" class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField label="لینک مقصد" name="link_url" :error="linkError">
              <UInput v-model="linkUrl" placeholder="https://..." class="w-full" :disabled="busy" dir="ltr" />
            </UFormField>
            <UFormField label="شروع نمایش (اختیاری)" name="starts_at" :error="startsAtError">
              <div class="relative">
                <UiDatePicker v-model="startsAtDate" custom-input="#banner-starts-at-input" />
                <UInput id="banner-starts-at-input" :model-value="formatShamsiDate(startsAtDate)"
                  placeholder="انتخاب تاریخ شمسی" readonly class="w-full">
                  <template #trailing>
                    <UButton v-if="startsAtDate" type="button" icon="i-heroicons-x-mark" color="neutral" variant="link"
                      size="xs" aria-label="پاک کردن تاریخ شروع" :disabled="busy" @click.stop="startsAtDate = ''" />
                  </template>
                </UInput>
              </div>
            </UFormField>
            <UFormField label="پایان نمایش (اختیاری)" name="ends_at" :error="endsAtError">
              <div class="relative">
                <UiDatePicker v-model="endsAtDate" custom-input="#banner-ends-at-input"
                  :min="startsAtDate || undefined" />
                <UInput id="banner-ends-at-input" :model-value="formatShamsiDate(endsAtDate)"
                  placeholder="انتخاب تاریخ شمسی" readonly class="w-full">
                  <template #trailing>
                    <UButton v-if="endsAtDate" type="button" icon="i-heroicons-x-mark" color="neutral" variant="link"
                      size="xs" aria-label="پاک کردن تاریخ پایان" :disabled="busy" @click.stop="endsAtDate = ''" />
                  </template>
                </UInput>
              </div>
            </UFormField>
            <UFormField label="ترتیب نمایش" name="sort_order" required :error="sortOrderError">
              <UInput v-model.number="sortOrder" type="number" min="0" dir="ltr" class="w-full" :disabled="busy" />
            </UFormField>
            <UFormField name="is_active" class="flex items-end my-2">
              <UCheckbox v-model="isActive" label="بنر فعال باشد" :disabled="busy" />
            </UFormField>
          </div>

          <section class="space-y-4">
            <div class="flex items-center gap-3">
              <div
                class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                <UIcon name="i-heroicons-arrow-up-tray" class="size-5" />
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">تصویر بنر</h3>
                <p class="text-xs text-gray-500">تصویر بنر را با فرمت WebP بارگذاری کنید.</p>
              </div>
            </div>

            <div class="max-w-lg">
              <ImageUpload :key="bannerId ?? 'new'" v-model="imageUrl" :label="title" :loading="isUploadingImage"
                :disabled="bannerId === null || busy" disabled-hint="پس از ثبت بنر، بارگذاری تصویر فعال می‌شود"
                :allowed-mime-types="['image/webp']" :upload-file="handleUploadImage"
                :remove-file="handleRemoveImage" />
              <p v-if="bannerId === null" class="mt-2 text-xs text-gray-500">ابتدا بنر را ثبت کنید، سپس تصویر را
                بارگذاری کنید.</p>
            </div>
          </section>
        </div>

        <template #footer>
          <div class="flex items-center justify-end gap-3">
            <UButton type="button" color="neutral" variant="outline" :disabled="busy"
              @click="navigateTo('/admin/banners')">
              انصراف
            </UButton>
            <UButton type="submit" color="primary" :loading="isSubmitting" :disabled="busy">
              {{ isEditing ? "ذخیره تغییرات" : "ثبت بنر" }}
            </UButton>
          </div>
        </template>
      </UCard>
    </form>
  </div>
</template>

<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import type { AdminBanner, AdminBannerPayload } from "~~/types/banner";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";
import { useAdminBannerForm } from "~/composables/dashboard/useAdminBannerForm";
import { adminBannerSchema } from "~/validation/admin-banner.schema";

const props = defineProps<{ banner?: AdminBanner | null }>();

const toast = useToast();
const {
  mutationError, isSubmitting, isUploadingImage, busy,
  saveBanner, uploadImage, removeImage,
} = useAdminBannerForm();

const bannerId = computed(() => props.banner?.id ?? null);
const isEditing = computed(() => bannerId.value !== null);

const imageUrl = ref<string | null>(props.banner?.image?.url ?? null);

const toFormValues = (banner?: AdminBanner | null): AdminBannerPayload => ({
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
  initialValues: toFormValues(props.banner),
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

const itemsPlacement = ref(['hotels', 'homepage', 'articles'])

const { value: sortOrder, errorMessage: sortOrderError } = useField<number>("sort_order");
const { value: isActive } = useField<boolean>("is_active");

watch(
  () => props.banner,
  (banner) => {
    if (!banner) return;
    imageUrl.value = banner.image?.url ?? null;
    resetForm({ values: toFormValues(banner) });
  },
);

const onSubmit = handleSubmit(async (values) => {
  if (busy.value) return;

  if (bannerId.value === null) {
    const created = await saveBanner(null, values);
    if (!created) {
      toast.add({ title: "خطا", description: mutationError.value ?? "ذخیره بنر ناموفق بود", color: "error", icon: "i-heroicons-x-circle" });
      return;
    }

    clearNuxtData("admin-banners");
    toast.add({ title: "موفقیت", description: "بنر ثبت شد؛ اکنون می‌توانید تصویر را بارگذاری کنید.", color: "success", icon: "i-heroicons-check-circle" });
    await navigateTo(`/admin/banners/${created.id}/edit`);
    return;
  }

  const updated = await saveBanner(bannerId.value, values);
  if (!updated) {
    toast.add({ title: "خطا", description: mutationError.value ?? "ذخیره بنر ناموفق بود", color: "error", icon: "i-heroicons-x-circle" });
    return;
  }

  imageUrl.value = updated.image?.url ?? imageUrl.value;
  resetForm({ values: toFormValues(updated) });
  clearNuxtData("admin-banners");
  toast.add({ title: "موفقیت", description: "بنر بروزرسانی شد", color: "success", icon: "i-heroicons-check-circle" });
  await navigateTo("/admin/banners");
});

const handleUploadImage = async (file: File): Promise<string | null> => {
  if (bannerId.value === null || busy.value) return null;
  const media = await uploadImage(bannerId.value, file);
  if (!media?.url) {
    toast.add({ title: "خطا", description: mutationError.value ?? "بارگذاری تصویر ناموفق بود", color: "error" });
    return null;
  }
  toast.add({ title: "موفقیت", description: "تصویر بنر ذخیره شد", color: "success" });
  return media.url;
};

const handleRemoveImage = async (): Promise<boolean> => {
  if (bannerId.value === null || busy.value || !confirm("تصویر بنر حذف شود؟")) return false;
  const success = await removeImage(bannerId.value);
  toast.add({ title: success ? "موفقیت" : "خطا", description: success ? "تصویر بنر حذف شد" : mutationError.value ?? "حذف تصویر ناموفق بود", color: success ? "success" : "error" });
  return success;
};
</script>
