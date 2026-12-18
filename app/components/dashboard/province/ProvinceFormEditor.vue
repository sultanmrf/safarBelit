<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton
        icon="i-heroicons-arrow-right"
        color="neutral"
        variant="ghost"
        @click="navigateTo('/admin/province')"
      />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "ویرایش استان" : "ثبت استان جدید" }}
        </h1>
        <p class="text-sm text-gray-500 mt-1">
          {{
            isEditing
              ? `ویرایش ${name || "استان"}`
              : "اطلاعات استان جدید را وارد کنید"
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
            <UIcon name="i-heroicons-map-pin" class="size-5" />
          </div>
          <div>
            <h3 class="font-semibold text-gray-900">اطلاعات استان</h3>
            <p class="text-xs text-gray-500">
              نام، اسلاگ، ترتیب و توضیحات استان را وارد کنید.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <UFormField
            label="نام استان"
            name="name"
            required
            :error="nameError"
          >
            <UInput
              v-model="name"
              placeholder="نام استان را وارد کنید"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField label="اسلاگ" name="slug" required :error="slugError">
            <UInput
              v-model="slug"
              dir="ltr"
              placeholder="province-slug"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField label="ترتیب" name="sort_order">
            <UInput
              v-model.number="sortOrder"
              type="number"
              dir="ltr"
              placeholder="0"
              class="w-full"
              size="lg"
            />
          </UFormField>
        </div>

        <UFormField label="توضیحات" name="description">
          <UTextarea
            v-model="description"
            :rows="4"
            placeholder="توضیحات استان..."
            class="w-full"
          />
        </UFormField>
      </div>

      <template #footer>
        <div class="flex items-center justify-end gap-3">
          <UButton
            color="neutral"
            variant="outline"
            @click="navigateTo('/admin/province')"
          >
            انصراف
          </UButton>
          <UButton color="primary" :loading="isSubmitting" @click="onSubmit">
            {{ isEditing ? "بروزرسانی استان" : "ثبت استان" }}
          </UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import type { Province, ProvincePayload } from "~~/types/provinces";
import { useProvinces } from "~/composables/dashboard/useProvinces";
import { provinceAdminSchema } from "~/validation/province-admin.schema";

const props = defineProps<{ province?: Province | null }>();

const isEditing = computed(() => !!props.province?.id);
const { isSubmitting, createProvince, updateProvince, mutationError } =
  useProvinces();
const toast = useToast();

const provinceToFormValues = (province?: Province | null) => ({
  name: province?.name ?? "",
  slug: province?.slug ?? "",
  description: province?.description ?? "",
  sort_order: province?.sort_order ?? 0,
});

const { handleSubmit, setValues } = useForm({
  validationSchema: provinceAdminSchema,
  initialValues: provinceToFormValues(props.province),
  validateOnMount: false,
});

const { value: name, errorMessage: nameError } = useField<string>("name");
const { value: slug, errorMessage: slugError } = useField<string>("slug");
const { value: description } = useField<string>("description");
const { value: sortOrder } = useField<number>("sort_order");

watch(
  () => props.province,
  (province) => {
    setValues(provinceToFormValues(province), false);
  },
  { immediate: true },
);

const getMutationMessage = (): string => {
  const err = mutationError.value;
  if (err && typeof err === "object" && "message" in err) {
    return String((err as { message: string }).message);
  }
  return "عملیات ناموفق بود. دوباره تلاش کنید.";
};

const onSubmit = handleSubmit(async (values) => {
  if (isSubmitting.value) return;

  const payload: ProvincePayload = {
    name: values.name.trim(),
    slug: values.slug.trim(),
    description: values.description?.trim() ?? "",
    sort_order: Number(values.sort_order) || 0,
  };

  let success = false;
  if (isEditing.value) {
    success = await updateProvince(props.province!.id, payload);
  } else {
    success = await createProvince(payload);
  }

  if (!success) {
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
    description: isEditing.value
      ? "استان با موفقیت ویرایش شد."
      : "استان با موفقیت ثبت شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  navigateTo("/admin/province");
});
</script>