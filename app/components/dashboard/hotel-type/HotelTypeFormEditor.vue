<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton
        icon="i-heroicons-arrow-right"
        color="neutral"
        variant="ghost"
        @click="navigateTo('/admin/typeResidence')"
      />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "ویرایش نوع اقامتگاه" : "ثبت نوع اقامتگاه جدید" }}
        </h1>
        <p class="text-sm text-gray-500 mt-1">
          {{
            isEditing
              ? `ویرایش ${name || "نوع اقامتگاه"}`
              : "اطلاعات نوع اقامتگاه را وارد کنید"
          }}
        </p>
      </div>
    </div>

    <UCard>
      <div class="space-y-6">
        <div class="flex items-center gap-3">
          <div
            class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400"
          >
            <UIcon name="i-heroicons-building-office-2" class="size-5" />
          </div>
          <div>
            <h3 class="font-semibold text-gray-900">اطلاعات نوع اقامتگاه</h3>
            <p class="text-xs text-gray-500">
              نام، اسلاگ، وضعیت فعال و ترتیب نمایش.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <UFormField
            label="نام"
            name="name"
            required
            :error="nameError"
          >
            <UInput
              v-model="name"
              placeholder="مثال: هتل"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField label="اسلاگ" name="slug" required :error="slugError">
            <UInput
              v-model="slug"
              dir="ltr"
              placeholder="hotel"
              class="w-full"
              size="lg"
            />
          </UFormField>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <UFormField label="ترتیب نمایش" name="sort_order">
            <UInput
              v-model.number="sortOrder"
              type="number"
              min="0"
              dir="ltr"
              placeholder="0"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <div class="flex items-end pb-2">
            <UCheckbox v-model="isActive" label="نوع فعال است" />
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex items-center justify-end gap-3">
          <UButton
            color="neutral"
            variant="outline"
            @click="navigateTo('/admin/typeResidence')"
          >
            انصراف
          </UButton>
          <UButton color="primary" :loading="isSubmitting" @click="onSubmit">
            {{ isEditing ? "بروزرسانی نوع" : "ثبت نوع" }}
          </UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import type { AdminHotelType, AdminHotelTypePayload } from "~~/types/hotel_type";
import { useHotelTypes } from "~/composables/dashboard/useHotelTypes";
import { hotelTypeAdminSchema } from "~/validation/hotel-type-admin.schema";
import { generateSlug } from "~/utils/hotel";

const props = defineProps<{ hotelType?: AdminHotelType | null }>();

const isEditing = computed(() => !!props.hotelType?.id);
const { isSubmitting, createHotelType, updateHotelType, mutationError } =
  useHotelTypes();
const toast = useToast();

const toFormValues = (hotelType?: AdminHotelType | null) => ({
  name: hotelType?.name ?? "",
  slug: hotelType?.slug ?? "",
  is_active: hotelType?.is_active ?? true,
  sort_order: hotelType?.sort_order ?? 0,
});

const { handleSubmit, setValues } = useForm({
  validationSchema: hotelTypeAdminSchema,
  initialValues: toFormValues(props.hotelType),
  validateOnMount: false,
});

const { value: name, errorMessage: nameError } = useField<string>("name");
const { value: slug, errorMessage: slugError } = useField<string>("slug");
const { value: isActive } = useField<boolean>("is_active");
const { value: sortOrder } = useField<number>("sort_order");

watch(
  () => props.hotelType,
  (hotelType) => {
    setValues(toFormValues(hotelType), false);
  },
  { immediate: true },
);

watch(name, (value) => {
  if (value && !slug.value && !isEditing.value) {
    slug.value = generateSlug(value);
  }
});

const getMutationMessage = (): string => {
  const err = mutationError.value;
  if (err && typeof err === "object" && "message" in err) {
    return String((err as { message: string }).message);
  }
  return "عملیات ناموفق بود. دوباره تلاش کنید.";
};

const onSubmit = handleSubmit(async (values) => {
  if (isSubmitting.value) return;

  debugger;
  const payload: AdminHotelTypePayload = {
    name: values.name.trim(),
    slug: values.slug.trim(),
    is_active: values.is_active,
    sort_order: Number(values.sort_order) || 0,
  };

  let success = false;
  if (isEditing.value) {
    success = await updateHotelType(props.hotelType!.id, payload);
  } else {
    success = await createHotelType(payload);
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
      ? "نوع اقامتگاه با موفقیت ویرایش شد."
      : "نوع اقامتگاه با موفقیت ثبت شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  navigateTo("/admin/typeResidence");
});
</script>