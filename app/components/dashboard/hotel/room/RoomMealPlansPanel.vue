<template>
  <div class="space-y-4">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h4 class="text-sm font-semibold text-gray-900">پلن‌های غذایی</h4>
        <p class="text-xs text-gray-500">
          هر نوع پلن در هر اتاق یک‌بار قابل ثبت است؛ حداقل یک پلن فعال لازم است.
        </p>
      </div>
      <UButton
        v-if="!readonly"
        icon="i-heroicons-plus"
        color="primary"
        variant="soft"
        size="sm"
        :disabled="!canManage || availableTypeItems.length === 0"
        @click="openCreateModal"
      >
        افزودن پلن
      </UButton>
    </div>

    <UAlert
      v-if="listError"
      color="error"
      variant="soft"
      icon="i-heroicons-exclamation-circle"
      :title="listError"
    />

    <div v-if="loading" class="flex justify-center py-8">
      <DashboardLoadingDot />
    </div>

    <div
      v-else-if="!mealPlans.length"
      class="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-gray-200 bg-gray-50 py-10 text-center"
    >
      <UIcon name="i-heroicons-inbox" class="size-10 text-gray-300" />
      <p class="text-sm text-gray-500">پلنی ثبت نشده</p>
    </div>

    <UTable v-else :data="mealPlans" :columns="columns" class="w-full">
      <template #meal_plan_label-cell="{ row }">
        <span class="font-medium text-gray-900">{{
          row.original.meal_plan_label
        }}</span>
        <code
          class="mr-2 text-[11px] text-gray-500"
          dir="ltr"
        >{{ row.original.meal_plan_type }}</code>
      </template>

      <template #base_price-cell="{ row }">
        <span class="text-sm text-gray-700">
          {{
            row.original.base_price != null
              ? row.original.base_price.toLocaleString("fa-IR")
              : "—"
          }}
        </span>
      </template>

      <template #is_active-cell="{ row }">
        <UBadge
          :color="row.original.is_active ? 'success' : 'neutral'"
          variant="soft"
          size="sm"
        >
          {{ row.original.is_active ? "فعال" : "غیرفعال" }}
        </UBadge>
      </template>

      <template #sort_order-cell="{ row }">
        <span dir="ltr" class="text-sm text-gray-600">{{
          row.original.sort_order
        }}</span>
      </template>

      <template #actions-cell="{ row }">
        <div v-if="!readonly" class="flex gap-2">
          <UButton
            icon="i-heroicons-pencil-square"
            size="sm"
            color="neutral"
            variant="soft"
            aria-label="ویرایش"
            @click="openEditModal(row.original)"
          />
          <UButton
            icon="i-heroicons-power"
            size="sm"
            :color="row.original.is_active ? 'warning' : 'success'"
            variant="soft"
            aria-label="تغییر وضعیت"
            :loading="togglingId === row.original.id"
            @click="toggleActive(row.original)"
          />
          <UButton
            icon="i-heroicons-trash"
            size="sm"
            color="error"
            variant="soft"
            aria-label="حذف"
            :loading="deletingId === row.original.id"
            @click="confirmDelete(row.original)"
          />
        </div>
        <span v-else class="text-xs text-gray-400">—</span>
      </template>
    </UTable>

    <UModal v-model:open="formModalOpen">
      <template #content>
        <form class="p-6 space-y-5" @submit.prevent="submitMealPlan">
          <div>
            <h3 class="text-lg font-bold text-gray-900">
              {{ editingPlan ? "ویرایش پلن غذایی" : "ثبت پلن غذایی" }}
            </h3>
          </div>

          <UFormField
            label="نوع پلن"
            name="meal_plan_type"
            required
            :error="mealPlanTypeError"
          >
            <USelect
              v-model="mealPlanType"
              :items="formTypeItems"
              :disabled="!!editingPlan"
              placeholder="انتخاب نوع پلن..."
              class="w-full"
            />
          </UFormField>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <UFormField
              label="قیمت پایه نمایشی (اختیاری)"
              name="base_price"
              :error="basePriceError"
            >
              <UInput
                :model-value="formatNumber(basePrice)"
                dir="ltr"
                placeholder="مثلاً 500,000"
                class="w-full"
                @update:model-value="basePrice = parseFormattedNumber($event)"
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
                dir="ltr"
                class="w-full"
              />
            </UFormField>
          </div>

          <UFormField name="is_active">
            <UCheckbox v-model="isActive" label="پلن فعال باشد" />
          </UFormField>

          <div class="flex justify-end gap-3">
            <UButton
              type="button"
              color="neutral"
              variant="outline"
              @click="formModalOpen = false"
            >
              انصراف
            </UButton>
            <UButton type="submit" color="primary" :loading="isSubmitting">
              {{ editingPlan ? "بروزرسانی" : "ثبت پلن" }}
            </UButton>
          </div>
        </form>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import { useField, useForm } from "vee-validate";
import type { AdminRoomMealPlan } from "~~/types/hotel/admin-room";
import { useRoomMealPlans } from "~/composables/dashboard/useRoomMealPlans";
import { useMealPlanTypes } from "~/composables/dashboard/useMealPlanTypes";
import {
  adminRoomMealPlanSchema,
  type AdminRoomMealPlanSchemaValues,
} from "~/validation/admin-room-meal-plan.schema";

const props = defineProps<{
  hotelId: number;
  roomId: number;
  readonly?: boolean;
}>();

const emit = defineEmits<{
  changed: [];
}>();

const toast = useToast();
const formModalOpen = ref(false);
const editingPlan = ref<AdminRoomMealPlan | null>(null);
const togglingId = ref<number | null>(null);

const canManage = computed(
  () => props.hotelId > 0 && props.roomId > 0 && !props.readonly,
);

const {
  mealPlans,
  loading,
  listError,
  mutationError,
  isSubmitting,
  deletingId,
  createMealPlan,
  updateMealPlan,
  patchMealPlan,
  deleteMealPlan,
} = useRoomMealPlans(
  () => props.hotelId,
  () => props.roomId,
);

const { optionItems: allTypeItems } = useMealPlanTypes();

const usedTypes = computed(
  () => new Set(mealPlans.value.map((plan) => plan.meal_plan_type)),
);

const availableTypeItems = computed(() =>
  allTypeItems.value.filter((item) => !usedTypes.value.has(item.value)),
);

const columns: TableColumn<AdminRoomMealPlan>[] = [
  { accessorKey: "meal_plan_label", header: "نوع پلن" },
  { accessorKey: "base_price", header: "قیمت پایه" },
  { accessorKey: "is_active", header: "وضعیت" },
  { accessorKey: "sort_order", header: "ترتیب" },
  { accessorKey: "actions", header: "عملیات" },
];

const { handleSubmit, resetForm, setValues } = useForm({
  validationSchema: adminRoomMealPlanSchema,
  validateOnMount: false,
});

const { value: mealPlanType, errorMessage: mealPlanTypeError } =
  useField<string>("meal_plan_type");
const { value: basePrice, errorMessage: basePriceError } = useField<
  number | null
>("base_price");
const { value: sortOrder, errorMessage: sortOrderError } =
  useField<number>("sort_order");
const { value: isActive } = useField<boolean>("is_active");

const formTypeItems = computed(() => {
  debugger;
  if (editingPlan.value) {
    return allTypeItems.value.filter(
      (item) =>
        item.value === editingPlan.value?.meal_plan_type ||
        !usedTypes.value.has(item.value),
    );
  }
  return availableTypeItems.value;
});

const openCreateModal = () => {
  editingPlan.value = null;
  resetForm({
    values: {
      meal_plan_type: availableTypeItems.value[0]?.value ?? "",
      base_price: null,
      sort_order: 0,
      is_active: true,
    },
  });
  formModalOpen.value = true;
};

const openEditModal = (plan: AdminRoomMealPlan) => {
  editingPlan.value = plan;
  setValues({
    meal_plan_type: plan.meal_plan_type,
    base_price: plan.base_price,
    sort_order: plan.sort_order,
    is_active: plan.is_active,
  });
  formModalOpen.value = true;
};

const submitMealPlan = handleSubmit(async (values) => {
  const typed = values as AdminRoomMealPlanSchemaValues;
  const payload = {
    meal_plan_type: typed.meal_plan_type,
    base_price: typed.base_price ?? null,
    is_active: typed.is_active,
    sort_order: typed.sort_order,
  };

  const result = editingPlan.value
    ? await updateMealPlan(editingPlan.value.id, payload)
    : await createMealPlan(payload);

  if (!result) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "ذخیره پلن ناموفق بود",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: editingPlan.value
      ? "پلن به‌روزرسانی شد"
      : "پلن جدید ثبت شد",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  formModalOpen.value = false;
  emit("changed");
});

const toggleActive = async (plan: AdminRoomMealPlan) => {
  togglingId.value = plan.id;
  const ok = await patchMealPlan(plan.id, { is_active: !plan.is_active });
  togglingId.value = null;

  if (!ok) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "تغییر وضعیت ناموفق بود",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "وضعیت پلن به‌روز شد",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
  emit("changed");
};

const confirmDelete = async (plan: AdminRoomMealPlan) => {
  const ok = await deleteMealPlan(plan.id);
  if (!ok) {
    toast.add({
      title: "خطا",
      description:
        mutationError.value ??
        "حذف پلن ممکن نیست؛ شاید تنها پلن فعال یا آخرین پلن اتاق باشد",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "پلن حذف شد",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
  emit("changed");
};
</script>