<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton
        icon="i-heroicons-arrow-right"
        color="neutral"
        variant="ghost"
        aria-label="بازگشت"
        @click="navigateTo('/admin/streets')"
      />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "ویرایش خیابان" : "ثبت خیابان جدید" }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">
          {{
            isEditing
              ? `ویرایش ${name || "خیابان"}`
              : "شهر و نام خیابان را وارد کنید"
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
            <UIcon name="i-heroicons-map" class="size-5" />
          </div>
          <div>
            <h3 class="font-semibold text-gray-900">اطلاعات خیابان</h3>
            <p class="text-xs text-gray-500">
              شهری که خیابان به آن تعلق دارد و نام یکتای خیابان در آن شهر را
              مشخص کنید.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <UFormField
            label="شهر"
            name="city_id"
            required
            :error="cityIdError"
          >
            <USelect
              v-model="cityId"
              :items="cityItems"
              :loading="citiesLoading"
              placeholder="انتخاب شهر..."
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField
            label="نام خیابان"
            name="name"
            required
            hint="حداکثر ۱۸۰ کاراکتر"
            :error="nameError"
          >
            <UInput
              v-model="name"
              placeholder="نام خیابان را وارد کنید"
              :maxlength="180"
              class="w-full"
              size="lg"
            />
          </UFormField>
        </div>
      </div>

      <template #footer>
        <div class="flex items-center justify-end gap-3">
          <UButton
            color="neutral"
            variant="outline"
            @click="navigateTo('/admin/streets')"
          >
            انصراف
          </UButton>
          <UButton color="primary" :loading="isSubmitting" @click="onSubmit">
            {{ isEditing ? "بروزرسانی خیابان" : "ثبت خیابان" }}
          </UButton>
        </div>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import type { Street, StreetPayload } from "~~/types/streets";
import { useCityOptions } from "~/composables/dashboard/useCityOptions";
import { useStreets } from "~/composables/dashboard/useStreets";
import {
  streetAdminSchema,
  type StreetAdminSchemaValues,
} from "~/validation/street-admin.schema";

const props = defineProps<{ street?: Street | null }>();

const isEditing = computed(() => !!props.street?.id);

const streetToFormValues = (street?: Street | null) => ({
  city_id: street?.city?.id,
  name: street?.name ?? "",
});

const { handleSubmit, setValues } = useForm({
  validationSchema: streetAdminSchema,
  initialValues: streetToFormValues(props.street),
  validateOnMount: false,
});

const { value: cityId, errorMessage: cityIdError } =
  useField<StreetAdminSchemaValues["city_id"]>("city_id");
const { value: name, errorMessage: nameError } = useField<string>("name");

watch(
  () => props.street,
  (street) => {
    setValues(streetToFormValues(street), false);
  },
  { immediate: true },
);

const { items: cityItems, loading: citiesLoading } = useCityOptions();

const {
  isSubmitting,
  createStreet,
  updateStreet,
  mutationMessage,
} = useStreets();

const toast = useToast();

const showErrorToast = () => {
  toast.add({
    title: "خطا",
    description: mutationMessage.value ?? "عملیات ناموفق بود. دوباره تلاش کنید.",
    color: "error",
    icon: "i-heroicons-x-circle",
  });
};

const onSubmit = handleSubmit(async (values) => {
  if (isSubmitting.value) return;

  const payload: StreetPayload = {
    city_id: values.city_id,
    name: values.name.trim(),
  };

  if (isEditing.value) {
    const updated = await updateStreet(props.street!.id, payload);

    if (!updated) {
      showErrorToast();
      return;
    }

    toast.add({
      title: "موفقیت",
      description: "خیابان با موفقیت ویرایش شد.",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    navigateTo("/admin/streets");
    return;
  }

  const created = await createStreet(payload);

  if (!created) {
    showErrorToast();
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "خیابان با موفقیت ثبت شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  navigateTo("/admin/streets");
});
</script>
