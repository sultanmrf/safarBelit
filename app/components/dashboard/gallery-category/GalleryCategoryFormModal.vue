<template>
  <UModal v-model:open="open">
    <template #content>
      <form class="p-6 space-y-5" @submit.prevent="onSubmit">
        <div>
          <h2 class="text-xl font-bold text-gray-900">
            {{ isEditing ? "ویرایش دسته‌بندی گالری" : "ایجاد دسته‌بندی گالری" }}
          </h2>
          <p class="mt-1 text-sm text-gray-500">
            نام، اسلاگ یکتا و ترتیب نمایش دسته‌بندی را مشخص کنید.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <UFormField
            label="نام دسته‌بندی"
            name="name"
            required
            :error="nameError"
          >
            <UInput
              v-model="name"
              placeholder="مثال: نمای اتاق"
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="اسلاگ"
            name="slug"
            required
            :error="slugError"
          >
            <UInput
              v-model="slug"
              dir="ltr"
              placeholder="room-view"
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="ترتیب نمایش"
            name="sort_order"
            :error="sortOrderError"
          >
            <UInput
              v-model.number="sortOrder"
              type="number"
              min="0"
              max="65535"
              dir="ltr"
              placeholder="0"
              class="w-full"
            />
          </UFormField>
        </div>

        <div class="flex justify-end gap-3">
          <UButton
            type="button"
            color="neutral"
            variant="outline"
            @click="open = false"
          >
            انصراف
          </UButton>
          <UButton type="submit" color="primary" :loading="isSubmitting">
            {{ isEditing ? "بروزرسانی" : "ثبت دسته‌بندی" }}
          </UButton>
        </div>
      </form>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import type { GalleryCategory, GalleryCategoryPayload } from "~~/types/gallery-category";
import { useGalleryCategories } from "~/composables/dashboard/useGalleryCategories";
import {
  galleryCategoryAdminSchema,
  type GalleryCategoryAdminSchemaValues,
} from "~/validation/gallery-category-admin.schema";

const props = defineProps<{
  category?: GalleryCategory | null;
}>();

const emit = defineEmits<{
  saved: [];
}>();

const open = defineModel<boolean>("open", { default: false });

const isEditing = computed(() => !!props.category?.id);

const toFormValues = (category?: GalleryCategory | null) => ({
  name: category?.name ?? "",
  slug: category?.slug ?? "",
  sort_order: category?.sort_order ?? 0,
});

const { handleSubmit, setValues } = useForm({
  validationSchema: galleryCategoryAdminSchema,
  initialValues: toFormValues(props.category),
  validateOnMount: false,
});

const { value: name, errorMessage: nameError } = useField<string>("name");
const { value: slug, errorMessage: slugError } = useField<string>("slug");
const { value: sortOrder, errorMessage: sortOrderError } =
  useField<GalleryCategoryAdminSchemaValues["sort_order"]>("sort_order");

watch(
  () => props.category,
  (category) => {
    setValues(toFormValues(category), false);
  },
  { immediate: true },
);

const { isSubmitting, createCategory, updateCategory, mutationMessage } =
  useGalleryCategories();

const toast = useToast();

const onSubmit = handleSubmit(async (values) => {
  if (isSubmitting.value) return;

  const payload: GalleryCategoryPayload = {
    name: values.name.trim(),
    slug: values.slug.trim(),
    sort_order: values.sort_order,
  };

  const success = isEditing.value
    ? await updateCategory(props.category!.id, payload)
    : await createCategory(payload);

  if (!success) {
    toast.add({
      title: "خطا",
      description: mutationMessage.value ?? "عملیات ناموفق بود. دوباره تلاش کنید.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: isEditing.value
      ? "دسته‌بندی گالری با موفقیت ویرایش شد."
      : "دسته‌بندی گالری با موفقیت ایجاد شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  open.value = false;
  emit("saved");
});
</script>
