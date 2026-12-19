<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton
        icon="i-heroicons-arrow-right"
        color="neutral"
        variant="ghost"
        @click="navigateTo('/admin/amenities')"
      />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "ویرایش امکان" : "ثبت امکان جدید" }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">
          {{
            isEditing
              ? `ویرایش ${name || "امکان"}`
              : "اطلاعات امکان جدید را وارد کنید"
          }}
        </p>
      </div>
    </div>

    <UCard>
      <div class="space-y-6">
        <div class="flex items-center gap-3">
          <div
            class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400"
          >
            <UIcon name="i-heroicons-sparkles" class="size-5" />
          </div>
          <div>
            <h3 class="font-semibold text-gray-900">اطلاعات امکان</h3>
            <p class="text-xs text-gray-500">
              نام، اسلاگ، دسته‌بندی و وضعیت نمایش امکان را وارد کنید.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <UFormField label="نام امکان" name="name" required :error="nameError">
            <UInput
              v-model="name"
              placeholder="نام امکان را وارد کنید"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField label="اسلاگ" name="slug" required :error="slugError">
            <UInput
              v-model="slug"
              dir="ltr"
              placeholder="amenity-slug"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField
            label="دسته‌بندی"
            name="amenity_category_id"
            required
            :error="categoryError"
          >
            <USelect
              v-model="categoryId"
              :items="categoryOptions"
              :loading="categoriesLoading"
              placeholder="انتخاب دسته‌بندی"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <div
            class="flex items-center justify-between gap-4 rounded-lg border border-default bg-elevated/40 px-4 py-3"
          >
            <div class="min-w-0">
              <p class="text-sm font-medium text-gray-900">وضعیت فعال</p>
              <p class="text-xs text-gray-500">
                امکان در لیست امکانات هتل نمایش داده می‌شود
              </p>
            </div>
            <USwitch v-model="isActive" />
          </div>
        </div>

        <USeparator />

        <section class="space-y-4">
          <div class="flex items-center gap-3">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"
            >
              <UIcon name="i-heroicons-photo" class="size-5" />
            </div>
            <div>
              <h3 class="font-semibold text-gray-900">ایکون امکان</h3>
            </div>
          </div>

          <div class="max-w-sm">
            <ImageUpload
              v-model="imageUrl"
              label="تصویر امکان"
              :loading="isUploadingImage"
              :disabled="!isEditing"
              disabled-hint="پس از ثبت امکان، بارگذاری تصویر فعال می‌شود"
              preview-height-class="h-48"
              :max-size-bytes="1024 * 500"
              :allowed-mime-types="amenityImageMimeTypes"
              :upload-file="uploadAmenityImageFile"
              :remove-file="removeAmenityImageFile"
            />
          </div>
        </section>
      </div>

      <template #footer>
        <div class="flex items-center justify-end gap-3">
          <UButton
            color="neutral"
            variant="outline"
            @click="navigateTo('/admin/amenities')"
          >
            انصراف
          </UButton>
          <UButton color="primary" :loading="isSubmitting" @click="onSubmit">
            {{ isEditing ? "بروزرسانی امکان" : "ثبت امکان" }}
          </UButton>
        </div>
      </template>
    </UCard>

    <UNotifications />
  </div>
</template>

<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import type { Amenities, AmenitiesPayload } from "~~/types/amenities";
import ImageUpload from "~/components/dashboard/ImageUpload.vue";
import { useAmenties } from "~/composables/dashboard/useAmenties";
import {
  amenityAdminSchema,
  type AmenityAdminSchemaValues,
} from "~/validation/amenity-admin.schema";

const props = defineProps<{ amenity?: Amenities | null }>();

const isEditing = computed(() => !!props.amenity?.id);

const amenityToFormValues = (
  amenity?: Amenities | null,
): AmenityAdminSchemaValues => ({
  amenity_category_id: amenity?.category?.id ?? 0,
  name: amenity?.name ?? "",
  slug: amenity?.slug ?? "",
  is_active: amenity?.is_active ?? true,
});

const { handleSubmit, setValues } = useForm({
  validationSchema: amenityAdminSchema,
  initialValues: amenityToFormValues(props.amenity),
  validateOnMount: false,
});

const { value: name, errorMessage: nameError } = useField<string>("name");
const { value: slug, errorMessage: slugError } = useField<string>("slug");
const { value: categoryId, errorMessage: categoryError } =
  useField<AmenityAdminSchemaValues["amenity_category_id"]>(
    "amenity_category_id",
  );
const { value: isActive } = useField<boolean>("is_active");

const imageUrl = ref<string | null>(props.amenity?.image?.url ?? null);

const amenityImageMimeTypes = ["image/svg+xml", "image/jpeg"];

watch(
  () => props.amenity,
  (amenity) => {
    setValues(amenityToFormValues(amenity), false);
    imageUrl.value = amenity?.image?.url ?? null;
  },
  { immediate: true },
);

const {
  categoryOptions,
  categoriesLoading,
  isSubmitting,
  isUploadingImage,
  mutationError,
  createAmenity,
  updateAmenity,
  uploadAmenityImage,
  removeAmenityImage,
} = useAmenties();

const toast = useToast();

const getMutationMessage = (): string => {
  const err = mutationError.value;
  if (err && typeof err === "object" && "message" in err) {
    return String((err as { message: string }).message);
  }
  return "عملیات ناموفق بود. دوباره تلاش کنید.";
};

const uploadAmenityImageFile = async (file: File): Promise<string | null> => {
  if (!props.amenity?.id) return null;

  const media = await uploadAmenityImage(props.amenity.id, file);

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
    description: "تصویر امکان با موفقیت بارگذاری شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return media.url;
};

const removeAmenityImageFile = async (): Promise<boolean> => {
  if (!props.amenity?.id) return false;

  const confirmed = confirm("آیا از حذف تصویر امکان اطمینان دارید؟");
  if (!confirmed) return false;

  const success = await removeAmenityImage(props.amenity.id);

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
    description: "تصویر امکان حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  return true;
};

const onSubmit = handleSubmit(async (values) => {
  if (isSubmitting.value) return;

  const payload: AmenitiesPayload = {
    amenity_category_id: Number(values.amenity_category_id),
    name: values.name.trim(),
    slug: values.slug.trim(),
    is_active: values.is_active,
  };

  if (isEditing.value) {
    const updated = await updateAmenity(props.amenity!.id, payload);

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
      description: "امکان با موفقیت ویرایش شد.",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    navigateTo("/admin/amenities");
    return;
  }

  const created = await createAmenity(payload);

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
    description: "امکان ثبت شد. اکنون می‌توانید تصویر آن را بارگذاری کنید.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  navigateTo(`/admin/amenities/${created.id}/edit`);
});
</script>
