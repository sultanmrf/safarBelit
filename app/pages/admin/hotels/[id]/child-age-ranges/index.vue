<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 class="text-2xl font-bold text-gray-900">بازه‌های سنی کودک</h1>
      <div class="flex flex-wrap gap-2">
        <UButton color="neutral" variant="outline" :to="`/admin/hotels/${hotelId}/edit`">بازگشت به هتل</UButton>
        <UButton icon="i-heroicons-plus" :disabled="loading || isSubmitting || !validHotel" @click="openForm()">افزودن بازه سنی</UButton>
      </div>
    </div>
    <UAlert v-if="!validHotel" color="error" title="شناسه هتل نامعتبر است" />
    <UCard v-else>
      <div v-if="loading" class="flex justify-center py-12"><DashboardLoadingDot /></div>
      <div v-else-if="listError" class="space-y-3 text-center py-8">
        <UAlert color="error" :title="listError" />
        <UButton variant="soft" @click="fetchItems()">تلاش مجدد</UButton>
      </div>
      <p v-else-if="!items.length" class="text-center text-gray-500 py-8">موردی ثبت نشده است</p>
      <UTable v-else :data="items" :columns="columns" class="w-full">
        <template #actions-cell="{ row }">
          <div class="flex gap-2">
            <UButton icon="i-heroicons-pencil" color="neutral" variant="soft" size="sm" aria-label="ویرایش" :disabled="isSubmitting" @click="openForm(row.original)" />
            <UButton icon="i-heroicons-trash" color="error" variant="soft" size="sm" aria-label="حذف" :disabled="isSubmitting" @click="removeItem(row.original.id)" />
          </div>
        </template>
      </UTable>
      <div v-if="meta && meta.last_page > 1" class="flex justify-center pt-4">
        <UPagination v-model:page="page" :total="meta.total" :items-per-page="meta.per_page" :disabled="loading || isSubmitting" />
      </div>
    </UCard>
    <UModal v-model:open="formOpen" :title="editingId === null ? 'افزودن بازه سنی' : 'ویرایش بازه سنی'">
      <template #body>
        <form class="space-y-4" @submit.prevent="onSubmit">
          <UFormField label="حداقل سن" name="min_age" required :error="min_ageError">
            <UInput v-model.number="min_age" type="number" min="0" dir="ltr" class="w-full" />
          </UFormField>
          <UFormField label="حداکثر سن" name="max_age" required :error="max_ageError">
            <UInput v-model.number="max_age" type="number" min="0" dir="ltr" class="w-full" />
          </UFormField>
          <div class="flex justify-end gap-2">
            <UButton color="neutral" variant="outline" :disabled="isSubmitting" @click="formOpen = false">انصراف</UButton>
            <UButton type="submit" :loading="isSubmitting">ذخیره</UButton>
          </div>
        </form>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import { useField, useForm } from "vee-validate";
import type { ChildAgeRange, ChildAgeRangePayload } from "~~/types/hotel/admin-child-age-ranges";
import { useChildAgeRanges } from "~/composables/dashboard/useChildAgeRanges";
import { adminChildAgeRangeSchema } from "~/validation/admin-child-age-ranges.schema";

definePageMeta({ layout: "admin" });

const route = useRoute();
const hotelId = Number(route.params.id);
const validHotel = Number.isSafeInteger(hotelId) && hotelId > 0;
const toast = useToast();
const { items, meta, page, loading, isSubmitting, listError, mutationError, fetchItems, saveItem, deleteItem } = useChildAgeRanges(hotelId);
const columns: TableColumn<ChildAgeRange>[] = [
  { accessorKey: "min_age", header: "حداقل سن" },
  { accessorKey: "max_age", header: "حداکثر سن" },
  { accessorKey: "actions", header: "عملیات" },
];

const formOpen = ref(false);
const editingId = ref<number | null>(null);
const { handleSubmit, resetForm } = useForm<ChildAgeRangePayload>({
  validationSchema: adminChildAgeRangeSchema,
});
const { value: min_age, errorMessage: min_ageError } = useField<number>("min_age");
const { value: max_age, errorMessage: max_ageError } = useField<number>("max_age");

const openForm = (item?: ChildAgeRange) => {
  editingId.value = item?.id ?? null;
  resetForm({ values: {
    min_age: item?.min_age ?? 0,
    max_age: item?.max_age ?? 0,
  } });
  formOpen.value = true;
};

const onSubmit = handleSubmit(async (values) => {
  if (isSubmitting.value) return;
  const success = await saveItem(editingId.value, values);
  if (!success) {
    toast.add({ title: "خطا", description: mutationError.value ?? "ذخیره ناموفق بود", color: "error" });
    return;
  }
  formOpen.value = false;
  toast.add({ title: "موفقیت", description: "اطلاعات ذخیره شد", color: "success" });
});

const removeItem = async (id: number) => {
  if (isSubmitting.value || !confirm("آیا از حذف این مورد اطمینان دارید؟")) return;
  if (!await deleteItem(id)) {
    toast.add({ title: "خطا", description: mutationError.value ?? "حذف ناموفق بود", color: "error" });
    return;
  }
  toast.add({ title: "موفقیت", description: "مورد حذف شد", color: "success" });
};
</script>
