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
              ? `ویرایش ${formData.name || "استان"}`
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
          <UFormField label="نام استان" name="name" required>
            <UInput
              v-model="formData.name"
              placeholder="نام استان را وارد کنید"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField label="اسلاگ" name="slug" required>
            <UInput
              v-model="formData.slug"
              dir="ltr"
              placeholder="province-slug"
              class="w-full"
              size="lg"
            />
          </UFormField>

          <UFormField label="ترتیب" name="sort_order">
            <UInput
              v-model.number="formData.sort_order"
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
            v-model="formData.description"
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
          <UButton color="primary" :loading="isSubmitting" @click="submit">
            {{ isEditing ? "بروزرسانی استان" : "ثبت استان" }}
          </UButton>
        </div>
      </template>
    </UCard>

    <ProvinceSeoCard
      v-if="isEditing && province"
      :province-id="province.id"
      :province-name="formData.name"
      :province-slug="formData.slug"
    />
  </div>
</template>

<script setup lang="ts">
import type { Province, ProvincePayload } from "~~/types/provinces";
import ProvinceSeoCard from "~/components/dashboard/province/ProvinceSeoCard.vue";
import { useProvinces } from "~/composables/dashboard/useProvinces";

const props = defineProps<{ province?: Province | null }>();

const isEditing = computed(() => !!props.province?.id);
const { isSubmitting, createProvince, updateProvince } = useProvinces();
const toast = useToast();

interface ProvinceForm {
  name: string;
  slug: string;
  description: string;
  sort_order: number;
}

const formData = ref<ProvinceForm>({
  name: props.province?.name ?? "",
  slug: props.province?.slug ?? "",
  description: props.province?.description ?? "",
  sort_order: props.province?.sort_order ?? 0,
});

const submit = async () => {
  if (isSubmitting.value) return;

  const name = formData.value.name.trim();
  const slug = formData.value.slug.trim();

  if (!name || !slug) {
    toast.add({
      title: "خطا",
      description: "نام و اسلاگ استان الزامی است.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  const payload: ProvincePayload = {
    name,
    slug,
    description: formData.value.description.trim(),
    sort_order: Number(formData.value.sort_order) || 0,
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
      description: "عملیات ناموفق بود. دوباره تلاش کنید.",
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
};
</script>
