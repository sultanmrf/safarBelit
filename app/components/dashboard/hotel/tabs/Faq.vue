<template>
  <div class="space-y-4">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-3">
        <div
          class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600"
        >
          <UIcon name="i-heroicons-question-mark-circle" class="size-5" />
        </div>
        <div>
          <h3 class="text-base font-semibold text-gray-900">سؤالات متداول هتل</h3>
          <p class="text-xs text-gray-500">
            مدیریت سؤالات و پاسخ‌های اختصاصی این هتل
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
        افزودن سؤال
      </UButton>
    </div>

    <UAlert
      v-if="!hotelId"
      color="warning"
      variant="soft"
      icon="i-heroicons-exclamation-triangle"
      title="ابتدا هتل را ذخیره کنید"
      description="برای مدیریت سؤالات متداول، هتل باید ابتدا ثبت شده و دارای شناسه باشد."
    />

    <template v-else>
      <div v-if="loading" class="flex justify-center py-12">
        <DashboardLoadingDot />
      </div>

      <div v-else-if="listError" class="space-y-3 py-8 text-center">
        <UAlert color="error" variant="soft" :title="listError" />
        <UButton variant="soft" :loading="loading" @click="fetchItems()">
          تلاش مجدد
        </UButton>
      </div>

      <div
        v-else-if="!items.length"
        class="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 py-16 text-center"
      >
        <UIcon
          name="i-heroicons-question-mark-circle"
          class="size-12 text-gray-300"
        />
        <p class="text-sm font-medium text-gray-600">
          سؤال متداولی برای این هتل ثبت نشده است
        </p>
        <UButton
          icon="i-heroicons-plus"
          color="primary"
          size="sm"
          :disabled="isSubmitting"
          @click="openForm()"
        >
          افزودن اولین سؤال
        </UButton>
      </div>

      <template v-else>
        <UTable :data="items" :columns="columns" class="w-full">
          <template #question-cell="{ row }">
            <p
              class="line-clamp-2 max-w-xs whitespace-pre-line text-sm font-medium text-gray-900"
            >
              {{ row.original.question }}
            </p>
          </template>
          <template #answer-cell="{ row }">
            <p
              class="line-clamp-2 max-w-md whitespace-pre-line text-sm text-gray-600"
            >
              {{ row.original.answer }}
            </p>
          </template>
          <template #sort_order-cell="{ row }">
            <span class="text-sm text-gray-700">
              {{ row.original.sort_order.toLocaleString("fa-IR") }}
            </span>
          </template>
          <template #is_active-cell="{ row }">
            <UBadge
              :color="row.original.is_active ? 'success' : 'neutral'"
              variant="soft"
            >
              {{ row.original.is_active ? "فعال" : "غیرفعال" }}
            </UBadge>
          </template>
          <template #actions-cell="{ row }">
            <div class="flex flex-wrap items-center gap-2">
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
                icon="i-heroicons-power"
                size="sm"
                color="info"
                variant="soft"
                :loading="togglingId === row.original.id"
                :disabled="isSubmitting && togglingId !== row.original.id"
                @click="toggleItem(row.original)"
              >
                {{ row.original.is_active ? "غیرفعال کردن" : "فعال کردن" }}
              </UButton>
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
      </template>
    </template>

    <UModal
      v-model:open="formOpen"
      :title="editingId === null ? 'افزودن سؤال متداول' : 'ویرایش سؤال متداول'"
    >
      <template #body>
        <form class="space-y-4" @submit.prevent="onSubmit">
          <UFormField
            label="سؤال"
            name="question"
            required
            :error="questionError"
          >
            <UTextarea
              v-model="question"
              :rows="2"
              :maxlength="2000"
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="پاسخ"
            name="answer"
            required
            :error="answerError"
          >
            <UTextarea
              v-model="answer"
              :rows="8"
              :maxlength="20000"
              class="w-full"
            />
          </UFormField>

          <div class="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            <UFormField
              label="ترتیب نمایش"
              name="sort_order"
              required
              :error="sortOrderError"
            >
              <UInput
                v-model.number="sortOrder"
                type="number"
                min="0"
                dir="ltr"
                class="w-full"
              />
            </UFormField>

            <UFormField
              label="وضعیت نمایش"
              name="is_active"
              help="سؤالات غیرفعال در صفحهٔ هتل نمایش داده نمی‌شوند."
            >
              <USwitch v-model="isActive" />
            </UFormField>
          </div>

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
import type { HotelCustomFaq, HotelCustomFaqPayload } from "~~/types/hotel/admin-faqs";
import { useHotelFaqs } from "~/composables/dashboard/useHotelFaqs";
import { adminHotelFaqSchema } from "~/validation/admin-faqs.schema";

const props = defineProps<{
  hotelId?: number;
}>();

const toast = useToast();

const {
  items,
  loading,
  isSubmitting,
  togglingId,
  listError,
  mutationError,
  fetchItems,
  saveItem,
  setItemActive,
  deleteItem,
} = useHotelFaqs(() => props.hotelId);

const columns: TableColumn<HotelCustomFaq>[] = [
  { accessorKey: "question", header: "سؤال" },
  { accessorKey: "answer", header: "پاسخ" },
  { accessorKey: "sort_order", header: "ترتیب نمایش" },
  { accessorKey: "is_active", header: "وضعیت نمایش" },
  { accessorKey: "actions", header: "عملیات" },
];

const formOpen = ref(false);
const editingId = ref<number | null>(null);

const { handleSubmit, resetForm } = useForm<HotelCustomFaqPayload>({
  validationSchema: adminHotelFaqSchema,
});
const { value: question, errorMessage: questionError } = useField<string>("question");
const { value: answer, errorMessage: answerError } = useField<string>("answer");
const { value: sortOrder, errorMessage: sortOrderError } = useField<number>("sort_order");
const { value: isActive } = useField<boolean>("is_active");

const openForm = (item?: HotelCustomFaq) => {
  editingId.value = item?.id ?? null;
  resetForm({
    values: {
      question: item?.question ?? "",
      answer: item?.answer ?? "",
      sort_order: item?.sort_order ?? 0,
      is_active: item?.is_active ?? true,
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
      description: mutationError.value ?? "ذخیره سؤال ناموفق بود",
      color: "error",
    });
    return;
  }
  formOpen.value = false;
  toast.add({ title: "موفقیت", description: "سؤال متداول با موفقیت ذخیره شد", color: "success" });
});

const toggleItem = async (item: HotelCustomFaq) => {
  if (isSubmitting.value) return;
  const nextActive = !item.is_active;
  const success = await setItemActive(item.id, nextActive);
  if (!success) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "تغییر وضعیت سؤال ناموفق بود",
      color: "error",
    });
    return;
  }
  toast.add({
    title: "موفقیت",
    description: nextActive ? "سؤال فعال شد" : "سؤال غیرفعال شد",
    color: "success",
  });
};

const removeItem = async (id: number) => {
  if (isSubmitting.value || !confirm("آیا از حذف این سؤال اطمینان دارید؟")) return;
  if (!await deleteItem(id)) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "حذف سؤال ناموفق بود",
      color: "error",
    });
    return;
  }
  toast.add({ title: "موفقیت", description: "سؤال متداول حذف شد", color: "success" });
};
</script>
