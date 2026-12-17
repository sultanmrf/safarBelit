<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton
        icon="i-heroicons-arrow-right"
        color="neutral"
        variant="ghost"
        @click="navigateTo('/admin/cities')"
      />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "ویرایش شهر" : "ثبت شهر جدید" }}
        </h1>
        <p class="text-sm text-gray-500 mt-1">
          {{
            isEditing
              ? `ویرایش ${formData.name || "شهر"}`
              : "اطلاعات شهر جدید را وارد کنید"
          }}
        </p>
      </div>
    </div>

    <div class="grid grid-cols-10 gap-4">
   <UCard class="col-span-10">
      <div class="space-y-6">

        <div class="flex items-center gap-3">
          <div
            class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400"
          >
            <UIcon name="i-heroicons-building-office-2" class="size-5" />
          </div>
          <div>
            <h3 class="font-semibold text-gray-900">اطلاعات شهر</h3>
            <p class="text-xs text-gray-500">
              استان، نام، اسلاگ و تنظیمات نمایش شهر را وارد کنید.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 grid-row-2 gap-4 sm:grid-cols-12">
         <div class="col-span-9 grid grid-cols-12 gap-4">
           <UFormField label="استان" name="province_id" required class="col-span-4">
            <USelect
              v-model="formData.province_id"
              :items="provinceItems"
              :loading="provincesLoading"
              placeholder="انتخاب استان..."
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField label="نام شهر" name="name" required class="col-span-4">
            <UInput
              v-model="formData.name"
              placeholder="نام شهر را وارد کنید"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField label="اسلاگ" name="slug" required class="col-span-4">
            <UInput
              v-model="formData.slug"
              dir="ltr"
              placeholder="city-slug"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField
          label="توضیح کوتاه"
          name="short_description"
          hint="حداکثر ۵۰۰ کاراکتر"
          class="col-span-12"
        >
          <UTextarea
            v-model="formData.short_description"
            :rows="7"
            placeholder="توضیح کوتاه شهر..."
            class="w-full"
            :maxlength="500"
          />
        </UFormField>
         </div>
            <div class="col-span-3">
              <UFormField
                label="تصویر شاخص شهر"
                name="featured_image"
              
              >
                <ImageUpload
                  v-model="featuredImageUrl"
                  label="تصویر شاخص شهر"
                  :loading="isUploadingImage"
                  :disabled="!isEditing || !city"
                  disabled-hint="پس از ثبت شهر، بارگذاری تصویر فعال می‌شود"
                  preview-height-class="h-60"
                  :max-size-bytes="1024 * 500"
                  :allowed-mime-types="cityFeaturedMimeTypes"
                  :upload-file="uploadFeaturedFile"
                  :remove-file="removeFeaturedFile"
                />
              </UFormField>
            </div>

        </div>

        <UFormField label="توضیحات" name="description">
          <UTextarea
            v-model="formData.description"
            :rows="10"
            placeholder="توضیحات کامل شهر..."
            class="w-full"
          />
        </UFormField>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="grid grid-cols-1 gap-4">
    <div
            class="flex items-center justify-between gap-4 rounded-lg border border-default bg-elevated/40 px-4 py-3"
          >
            <div class="min-w-0">
              <p class="text-sm font-medium text-gray-900">نمایش در صفحه اصلی</p>
              <p class="text-xs text-gray-500">شهر در بخش شهرهای محبوب صفحه اصلی</p>
            </div>
            <USwitch v-model="formData.is_featured_homepage" />
          </div>

          <div
            class="flex items-center justify-between gap-4 rounded-lg border border-default bg-elevated/40 px-4 py-3"
          >
            <div class="min-w-0">
              <p class="text-sm font-medium text-gray-900">نمایش در مجله</p>
              <p class="text-xs text-gray-500">شهر در بخش‌های مرتبط با مجله</p>
            </div>
            <USwitch v-model="formData.is_featured_blog" />
          </div>
          </div>  
        
          <div class="grid grid-cols-1 gap-4">

          <UFormField label="ترتیب صفحه اصلی" name="homepage_sort_order">
            <UInput
              v-model.number="formData.homepage_sort_order"
              type="number"
              dir="ltr"
              placeholder="0"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField label="ترتیب مجله" name="blog_sort_order">
            <UInput
              v-model.number="formData.blog_sort_order"
              type="number"
              dir="ltr"
              placeholder="0"
              class="w-full"
              size="lg"
            />
          </UFormField>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex items-center justify-end gap-3">
          <UButton
            color="neutral"
            variant="outline"
            @click="navigateTo('/admin/cities')"
          >
            انصراف
          </UButton>
          <UButton color="primary" :loading="isSubmitting" @click="submit">
            {{ isEditing ? "بروزرسانی شهر" : "ثبت شهر" }}
          </UButton>
        </div>
      </template>
    </UCard>
    </div>

  </div>
</template>

<script setup lang="ts">
import type { City, CityPayload } from "~~/types/cities";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";
import { useCities } from "~/composables/dashboard/useCities";
import { useProvinceOptions } from "~/composables/dashboard/useProvinceOptions";

const props = defineProps<{ city?: City | null }>();

const isEditing = computed(() => !!props.city?.id);
const {
  isSubmitting,
  isUploadingImage,
  createCity,
  updateCity,
  uploadCityFeaturedImage,
  removeCityFeaturedImage,
  mutationError,
} = useCities();

const { items: provinceItems, loading: provincesLoading } = useProvinceOptions();

const toast = useToast();

interface CityForm {
  province_id: number | undefined;
  name: string;
  slug: string;
  short_description: string;
  description: string;
  is_featured_homepage: boolean;
  is_featured_blog: boolean;
  homepage_sort_order: number;
  blog_sort_order: number;
}

const formData = ref<CityForm>({
  province_id: props.city?.province_id,
  name: props.city?.name ?? "",
  slug: props.city?.slug ?? "",
  short_description: props.city?.short_description ?? "",
  description: props.city?.description ?? "",
  is_featured_homepage: props.city?.is_featured_homepage ?? false,
  is_featured_blog: props.city?.is_featured_blog ?? false,
  homepage_sort_order: props.city?.homepage_sort_order ?? 0,
  blog_sort_order: props.city?.blog_sort_order ?? 0,
});

const featuredImageUrl = ref<string | null>(
  props.city?.featured_image?.url ?? null,
);

watch(
  () => props.city?.featured_image?.url,
  (url) => {
    featuredImageUrl.value = url ?? null;
  },
);

const getMutationMessage = (): string => {
  const err = mutationError.value;
  if (err && typeof err === "object" && "message" in err) {
    return String((err as { message: string }).message);
  }
  return "عملیات ناموفق بود. دوباره تلاش کنید.";
};

const cityFeaturedMimeTypes = ["image/webp"];

const uploadFeaturedFile = async (file: File): Promise<string | null> => {
  if (!props.city?.id) return null;

  const media = await uploadCityFeaturedImage(props.city.id, file);

  if (!media) {
    toast.add({
      title: "خطا",
      description: getMutationMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return null;
  }

  toast.add({
    title: "موفقیت",
    description: "تصویر شاخص با موفقیت بارگذاری شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return media.url;
};

const removeFeaturedFile = async (): Promise<boolean> => {
  if (!props.city?.id) return false;

  const confirmed = confirm("آیا از حذف تصویر شاخص اطمینان دارید؟");
  if (!confirmed) return false;

  const success = await removeCityFeaturedImage(props.city.id);

  if (!success) {
    toast.add({
      title: "خطا",
      description: getMutationMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return false;
  }

  toast.add({
    title: "موفقیت",
    description: "تصویر شاخص حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return true;
};

const submit = async () => {
  if (isSubmitting.value) return;

  const name = formData.value.name.trim();
  const slug = formData.value.slug.trim();
  const provinceId = formData.value.province_id;

  if (!name || !slug || provinceId === undefined) {
    toast.add({
      title: "خطا",
      description: "استان، نام و اسلاگ شهر الزامی است.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  const payload: CityPayload = {
    province_id: provinceId,
    name,
    slug,
    short_description: formData.value.short_description.trim() || null,
    description: formData.value.description.trim() || null,
    is_featured_homepage: formData.value.is_featured_homepage,
    is_featured_blog: formData.value.is_featured_blog,
    homepage_sort_order: Number(formData.value.homepage_sort_order) || 0,
    blog_sort_order: Number(formData.value.blog_sort_order) || 0,
  };

  if (isEditing.value) {
    const updated = await updateCity(props.city!.id, payload);

    if (!updated) {
      toast.add({
        title: "خطا",
        description: getMutationMessage(),
        color: "error",
        icon: "i-heroicons-x-circle",
      });
      return;
    }

    toast.add({
      title: "موفقیت",
      description: "شهر با موفقیت ویرایش شد.",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    navigateTo("/admin/cities");
    return;
  }

  const created = await createCity(payload);

  if (!created) {
    toast.add({
      title: "خطا",
      description: getMutationMessage(),
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "شهر ثبت شد. اکنون می‌توانید تصویر شاخص را بارگذاری کنید.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  navigateTo(`/admin/cities/${created.id}/edit`);
};
</script>