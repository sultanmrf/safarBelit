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
              ? `ویرایش ${name || "شهر"}`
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
           <UFormField
            label="استان"
            name="province_id"
            required
            class="col-span-4"
            :error="provinceIdError"
          >
            <USelect
              v-model="provinceId"
              :items="provinceItems"
              :loading="provincesLoading"
              placeholder="انتخاب استان..."
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField
            label="نام شهر"
            name="name"
            required
            class="col-span-4"
            :error="nameError"
          >
            <UInput
              v-model="name"
              placeholder="نام شهر را وارد کنید"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField
            label="اسلاگ"
            name="slug"
            required
            class="col-span-4"
            :error="slugError"
          >
            <UInput
              v-model="slug"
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
          :error="shortDescriptionError"
        >
          <UTextarea
            v-model="shortDescription"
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
            v-model="description"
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
            <USwitch v-model="isFeaturedHomepage" />
          </div>

          <div
            class="flex items-center justify-between gap-4 rounded-lg border border-default bg-elevated/40 px-4 py-3"
          >
            <div class="min-w-0">
              <p class="text-sm font-medium text-gray-900">نمایش در مجله</p>
              <p class="text-xs text-gray-500">شهر در بخش‌های مرتبط با مجله</p>
            </div>
            <USwitch v-model="isFeaturedBlog" />
          </div>
          </div>  
        
          <div class="grid grid-cols-1 gap-4">

          <UFormField label="ترتیب صفحه اصلی" name="homepage_sort_order">
            <UInput
              v-model.number="homepageSortOrder"
              type="number"
              dir="ltr"
              placeholder="0"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField label="ترتیب مجله" name="blog_sort_order">
            <UInput
              v-model.number="blogSortOrder"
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
          <UButton color="primary" :loading="isSubmitting" @click="onSubmit">
            {{ isEditing ? "بروزرسانی شهر" : "ثبت شهر" }}
          </UButton>
        </div>
      </template>
    </UCard>
    </div>

  </div>
</template>

<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import type { City, CityPayload } from "~~/types/cities";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";
import { useCities } from "~/composables/dashboard/useCities";
import { useProvinceOptions } from "~/composables/dashboard/useProvinceOptions";
import {
  cityAdminSchema,
  type CityAdminSchemaValues,
} from "~/validation/city-admin.schema";

const props = defineProps<{ city?: City | null }>();

const isEditing = computed(() => !!props.city?.id);

const cityToFormValues = (city?: City | null) => ({
  province_id: city?.province_id,
  name: city?.name ?? "",
  slug: city?.slug ?? "",
  short_description: city?.short_description ?? "",
  description: city?.description ?? "",
  is_featured_homepage: city?.is_featured_homepage ?? false,
  is_featured_blog: city?.is_featured_blog ?? false,
  homepage_sort_order: city?.homepage_sort_order ?? 0,
  blog_sort_order: city?.blog_sort_order ?? 0,
});

const { handleSubmit, setValues } = useForm({
  validationSchema: cityAdminSchema,
  initialValues: cityToFormValues(props.city),
  validateOnMount: false,
});

const { value: provinceId, errorMessage: provinceIdError } =
  useField<CityAdminSchemaValues["province_id"]>("province_id");
const { value: name, errorMessage: nameError } =
  useField<string>("name");
const { value: slug, errorMessage: slugError } =
  useField<string>("slug");
const { value: shortDescription, errorMessage: shortDescriptionError } =
  useField<string>("short_description");
const { value: description } = useField<string>("description");
const { value: isFeaturedHomepage } = useField<boolean>("is_featured_homepage");
const { value: isFeaturedBlog } = useField<boolean>("is_featured_blog");
const { value: homepageSortOrder } = useField<number>("homepage_sort_order");
const { value: blogSortOrder } = useField<number>("blog_sort_order");

watch(
  () => props.city,
  (city) => {
    setValues(cityToFormValues(city), false);
  },
  { immediate: true },
);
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

const onSubmit = handleSubmit(async (values) => {
  if (isSubmitting.value) return;

  const payload: CityPayload = {
    province_id: values.province_id,
    name: values.name.trim(),
    slug: values.slug.trim(),
    short_description: values.short_description?.trim() || null,
    description: values.description?.trim() || null,
    is_featured_homepage: values.is_featured_homepage,
    is_featured_blog: values.is_featured_blog,
    homepage_sort_order: Number(values.homepage_sort_order) || 0,
    blog_sort_order: Number(values.blog_sort_order) || 0,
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
});
</script>