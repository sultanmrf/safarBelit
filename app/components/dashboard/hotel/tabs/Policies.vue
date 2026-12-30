<template>
  <div class="space-y-4">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-3">
        <div
          class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600"
        >
          <UIcon name="i-heroicons-document-text" class="size-5" />
        </div>
        <div>
          <h3 class="text-base font-semibold text-gray-900">قوانین هتل</h3>
          <p class="text-xs text-gray-500">
            فهرست و مدیریت قوانین و مقررات مرتبط با این هتل
          </p>
        </div>
      </div>

      <UButton
        icon="i-heroicons-plus"
        color="primary"
        variant="outline"
        :disabled="!hotelId || loading || isSubmitting"
        @click="openForm()"
      >
        افزودن قانون
      </UButton>
    </div>

    <UAlert
      v-if="!hotelId"
      color="warning"
      variant="soft"
      icon="i-heroicons-exclamation-triangle"
      title="ابتدا هتل را ذخیره کنید"
      description="برای مدیریت قوانین، هتل باید ابتدا ثبت شده و دارای شناسه باشد."
    />

    <template v-else>
      <div v-if="loading" class="flex justify-center py-12">
        <DashboardLoadingDot />
      </div>

      <div v-else-if="listError" class="space-y-3 py-8 text-center">
        <UAlert color="error" variant="soft" :title="listError" />
        <UButton variant="soft" @click="fetchItems()">تلاش مجدد</UButton>
      </div>

      <div
        v-else-if="!items.length"
        class="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 py-16 text-center"
      >
        <UIcon name="i-heroicons-document-text" class="size-12 text-gray-300" />
        <p class="text-sm font-medium text-gray-600">قانونی ثبت نشده است</p>
        <UButton
          icon="i-heroicons-plus"
          color="primary"
          size="sm"
          @click="openForm()"
        >
          افزودن اولین قانون
        </UButton>
      </div>

      <template v-else>
        <UTable :data="items" :columns="columns" class="w-full">
          <template #title-cell="{ row }">
            <span class="font-medium text-gray-900">{{ row.original.title }}</span>
          </template>
          <template #body-cell="{ row }">
            <p class="line-clamp-2 max-w-md text-sm text-gray-600">
              {{ row.original.body }}
            </p>
          </template>
          <template #sort_order-cell="{ row }">
            <span class="text-sm text-gray-700">
              {{ row.original.sort_order.toLocaleString("fa-IR") }}
            </span>
          </template>
          <template #actions-cell="{ row }">
            <div class="flex flex-wrap gap-2">
              <UButton
                icon="i-heroicons-pencil-square"
                size="sm"
                color="primary"
                variant="soft"
                aria-label="ویرایش"
                :disabled="isSubmitting"
                @click="openForm(row.original)"
              />
              <UButton
                icon="i-heroicons-trash"
                size="sm"
                color="error"
                variant="soft"
                aria-label="حذف"
                :disabled="isSubmitting"
                @click="removeItem(row.original.id)"
              />
            </div>
          </template>
        </UTable>

        <div v-if="meta && meta.last_page > 1" class="flex justify-center pt-4">
          <UPagination
            v-model:page="page"
            :total="meta.total"
            :items-per-page="meta.per_page"
            :disabled="loading || isSubmitting"
          />
        </div>
      </template>
    </template>

    <UModal
      v-model:open="formOpen"
      :title="editingId === null ? 'افزودن قانون' : 'ویرایش قانون'"
    >
      <template #body>
        <form class="space-y-4" @submit.prevent="onSubmit">
          <UFormField
            label="عنوان"
            name="title"
            required
            :error="titleError"
          >
            <UInput v-model="title" class="w-full" />
          </UFormField>
          <UFormField
            label="متن قانون"
            name="body"
            required
            :error="bodyError"
          >
            <UTextarea v-model="body" :rows="4" class="w-full" />
          </UFormField>
          <UFormField
            label="ترتیب نمایش"
            name="sort_order"
            required
            :error="sort_orderError"
          >
            <UInput
              v-model.number="sort_order"
              type="number"
              min="0"
              dir="ltr"
              class="w-full"
            />
          </UFormField>
          <div class="flex justify-end gap-2">
            <UButton
              color="neutral"
              variant="outline"
              :disabled="isSubmitting"
              @click="formOpen = false"
            >
              انصراف
            </UButton>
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
import type { HotelPolicy, HotelPolicyPayload } from "~~/types/hotel/admin-policies";
import { useHotelPolicies } from "~/composables/dashboard/useHotelPolicies";
import { adminHotelPolicySchema } from "~/validation/admin-policies.schema";

const props = defineProps<{
  hotelId?: number;
}>();

const toast = useToast();

const {
  items,
  meta,
  page,
  loading,
  isSubmitting,
  listError,
  mutationError,
  fetchItems,
  saveItem,
  deleteItem,
} = useHotelPolicies(() => props.hotelId);

const columns: TableColumn<HotelPolicy>[] = [
  { accessorKey: "title", header: "عنوان" },
  { accessorKey: "body", header: "متن قانون" },
  { accessorKey: "sort_order", header: "ترتیب نمایش" },
  { accessorKey: "actions", header: "عملیات" },
];

const formOpen = ref(false);
const editingId = ref<number | null>(null);

const { handleSubmit, resetForm } = useForm<HotelPolicyPayload>({
  validationSchema: adminHotelPolicySchema,
});
const { value: title, errorMessage: titleError } = useField<string>("title");
const { value: body, errorMessage: bodyError } = useField<string>("body");
const { value: sort_order, errorMessage: sort_orderError } = useField<number>("sort_order");

const openForm = (item?: HotelPolicy) => {
  editingId.value = item?.id ?? null;
  resetForm({
    values: {
      title: item?.title ?? "",
      body: item?.body ?? "",
      sort_order: item?.sort_order ?? 0,
    },
  });
  formOpen.value = true;
};

const onSubmit = handleSubmit(async (values) => {
  if (isSubmitting.value) return;
  const success = await saveItem(editingId.value, values);
  if (!success) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "ذخیره قانون ناموفق بود",
      color: "error",
    });
    return;
  }
  formOpen.value = false;
  toast.add({ title: "موفقیت", description: "قانون با موفقیت ذخیره شد", color: "success" });
});

const removeItem = async (id: number) => {
  if (isSubmitting.value || !confirm("آیا از حذف این قانون اطمینان دارید؟")) return;
  if (!await deleteItem(id)) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "حذف قانون ناموفق بود",
      color: "error",
    });
    return;
  }
  toast.add({ title: "موفقیت", description: "قانون حذف شد", color: "success" });
};
</script>
