<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت نرخ روزانه اتاق</h1>
        <p class="text-sm text-gray-500 mt-1">مبالغ به تومان و تاریخ‌ها به میلادی هستند.</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <UButton color="neutral" variant="outline" :to="`/admin/hotels/${hotelId}/rooms/${roomId}/edit?tab=meal-plans`">بازگشت به اتاق</UButton>
        <UButton color="neutral" variant="outline" :to="`/admin/hotels/${hotelId}/child-age-ranges`">بازه‌های سنی کودک</UButton>
      </div>
    </div>

    <UCard>
      <form class="space-y-4" @submit.prevent="loadPrices">
        <UAlert v-if="planError" color="error" :title="planError" />
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <UFormField label="پلن غذایی" required>
            <USelect v-model="mealPlanId" :items="planOptions" :loading="plansLoading" :disabled="busy" placeholder="انتخاب پلن" class="w-full" />
          </UFormField>
          <UFormField label="از تاریخ" required>
            <UInput v-model="from" type="date" dir="ltr" :disabled="busy" class="w-full" />
          </UFormField>
          <UFormField label="تا تاریخ" required>
            <UInput v-model="to" type="date" dir="ltr" :disabled="busy" class="w-full" />
          </UFormField>
        </div>
        <UAlert v-if="rangeError" color="error" :title="rangeError" />
        <UButton type="submit" icon="i-heroicons-magnifying-glass" :loading="loading" :disabled="!mealPlanId || busy">دریافت نرخ‌ها</UButton>
      </form>
    </UCard>

    <UAlert v-if="listError" color="error" :title="listError" />
    <div v-if="loading" class="flex justify-center py-12"><DashboardLoadingDot /></div>
    <UCard v-else-if="matchesLoaded">
      <template #header>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="font-semibold">نرخ‌های روزانه</h2>
          <div class="flex flex-wrap gap-2">
            <UButton icon="i-heroicons-pencil" variant="soft" :disabled="!canBulk || busy" @click="openPriceForm()">ثبت گروهی</UButton>
            <UButton icon="i-heroicons-trash" color="error" variant="soft" :disabled="!canBulk || busy" @click="removeBulk()">حذف گروهی</UButton>
          </div>
        </div>
        <div class="flex flex-wrap gap-3 mt-4">
          <UCheckbox v-for="day in weekdays" :key="day.value" :label="day.label" :model-value="selectedWeekdays.includes(day.value)" :disabled="busy" @update:model-value="toggleWeekday(day.value, $event === true)" />
        </div>
        <p class="text-xs text-gray-500 mt-2">اگر روزی انتخاب نشود، عملیات گروهی شامل تمام روزهای بازه است. بازه گروهی حداکثر ۳۶۵ روز است و نباید در گذشته شروع شود.</p>
      </template>
      <p v-if="!prices.length" class="text-center py-8 text-gray-500">نرخی یافت نشد</p>
      <UTable v-else :data="prices" :columns="columns" class="w-full">
        <template #original_price-cell="{ row }">{{ formatNumber(row.original.original_price) || "—" }}</template>
        <template #final_price-cell="{ row }">{{ formatNumber(row.original.final_price) || "—" }}</template>
        <template #extra_person_price-cell="{ row }">{{ formatNumber(row.original.extra_person_price) || "—" }}</template>
        <template #actions-cell="{ row }">
          <div class="flex gap-2">
            <UButton icon="i-heroicons-pencil" size="sm" color="neutral" variant="soft" aria-label="ویرایش نرخ" :disabled="row.original.date < today || busy" @click="openPriceForm(row.original)" />
            <UButton icon="i-heroicons-trash" size="sm" color="error" variant="soft" aria-label="حذف نرخ" :disabled="row.original.date < today || row.original.id == null || busy" @click="removePrice(row.original)" />
          </div>
        </template>
      </UTable>
    </UCard>

    <UModal v-model:open="formOpen" :title="editingDate ? 'ویرایش نرخ ' + editingDate : 'ثبت گروهی نرخ'">
      <template #body>
        <form class="space-y-4" @submit.prevent="onSubmit">
          <UFormField label="قیمت اصلی" required :error="originalError">
            <UInput :model-value="formatNumber(originalPrice)" dir="ltr" class="w-full" @update:model-value="originalPrice = parseFormattedNumber($event) ?? NaN" />
          </UFormField>
          <UFormField label="قیمت نهایی" required :error="finalError">
            <UInput :model-value="formatNumber(finalPrice)" dir="ltr" class="w-full" @update:model-value="finalPrice = parseFormattedNumber($event) ?? NaN" />
          </UFormField>
          <UCheckbox v-model="changeExtra" label="تغییر قیمت نفر اضافه" />
          <UFormField v-if="changeExtra" label="قیمت نفر اضافه (خالی برای پاک‌کردن)" :error="extraError">
            <UInput :model-value="formatNumber(extraPrice)" dir="ltr" class="w-full" @update:model-value="extraPrice = parseFormattedNumber($event)" />
          </UFormField>
          <div class="flex justify-end gap-2">
            <UButton color="neutral" variant="outline" :disabled="isSubmitting" @click="formOpen = false">انصراف</UButton>
            <UButton type="submit" :loading="isSubmitting">ذخیره نرخ</UButton>
          </div>
        </form>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import { useField, useForm } from "vee-validate";
import type { AdminDailyPrice, DailyPriceFormValues, DailyPricePayload, DailyPriceBulkRange } from "~~/types/hotel/admin-daily-price";
import { useRoomMealPlans } from "~/composables/dashboard/useRoomMealPlans";
import { useRoomDailyPrices } from "~/composables/dashboard/useRoomDailyPrices";
import { adminDailyPriceSchema, dailyPriceRangeSchema } from "~/validation/admin-daily-price.schema";
import { formatNumber, parseFormattedNumber } from "~/utils/number-format";

definePageMeta({ layout: "admin" });

const route = useRoute();
const hotelId = Number(route.params.id);
const roomId = Number(route.params.roomId);
const toast = useToast();
const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tehran", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const from = ref(today);
const to = ref(today);
const mealPlanId = ref<number>();
const rangeError = ref<string | null>(null);
const { mealPlans, loading: plansLoading, listError: planError } = useRoomMealPlans(hotelId, roomId);
const planOptions = computed(() => mealPlans.value.map((plan) => ({ label: plan.meal_plan_label, value: plan.id })));
const { prices, loading, isSubmitting, listError, mutationError, loadedRange, loadedPlanId, fetchPrices, updatePrice, updatePrices, deletePrice, deletePrices } = useRoomDailyPrices(hotelId, roomId);
const busy = computed(() => loading.value || isSubmitting.value);
const matchesLoaded = computed(() => !!loadedRange.value && loadedPlanId.value === mealPlanId.value && loadedRange.value.from === from.value && loadedRange.value.to === to.value);
const canBulk = computed(() => matchesLoaded.value && from.value >= today && (Date.parse(to.value) - Date.parse(from.value)) / 86400000 < 365);

const weekdays = [
  { label: "شنبه", value: 6 }, { label: "یکشنبه", value: 7 },
  { label: "دوشنبه", value: 1 }, { label: "سه‌شنبه", value: 2 },
  { label: "چهارشنبه", value: 3 }, { label: "پنجشنبه", value: 4 },
  { label: "جمعه", value: 5 },
];
const selectedWeekdays = ref<number[]>([]);
const toggleWeekday = (day: number, checked: boolean) => {
  selectedWeekdays.value = checked
    ? [...new Set([...selectedWeekdays.value, day])]
    : selectedWeekdays.value.filter((value) => value !== day);
};
const bulkRange = (): DailyPriceBulkRange => ({
  from: from.value,
  to: to.value,
  ...(selectedWeekdays.value.length ? { weekdays: [...selectedWeekdays.value] } : {}),
});

const columns: TableColumn<AdminDailyPrice>[] = [
  { accessorKey: "date", header: "تاریخ" },
  { accessorKey: "original_price", header: "قیمت اصلی" },
  { accessorKey: "final_price", header: "قیمت نهایی" },
  { accessorKey: "discount_percent", header: "درصد تخفیف" },
  { accessorKey: "extra_person_price", header: "نفر اضافه" },
  { accessorKey: "actions", header: "عملیات" },
];

const loadPrices = async () => {
  if (!mealPlanId.value || busy.value) return;
  rangeError.value = null;
  try {
    const range = await dailyPriceRangeSchema.validate({ from: from.value, to: to.value });
    await fetchPrices(mealPlanId.value, range);
  } catch (error) {
    rangeError.value = error instanceof Error ? error.message : "بازه تاریخ نامعتبر است";
  }
};

const formOpen = ref(false);
const editingDate = ref<string | null>(null);
const { handleSubmit, resetForm } = useForm<DailyPriceFormValues>({ validationSchema: adminDailyPriceSchema });
const { value: originalPrice, errorMessage: originalError } = useField<number>("original_price");
const { value: finalPrice, errorMessage: finalError } = useField<number>("final_price");
const { value: extraPrice, errorMessage: extraError } = useField<number | null>("extra_person_price");
const { value: changeExtra } = useField<boolean>("change_extra_person_price");

const openPriceForm = (price?: AdminDailyPrice) => {
  if (busy.value || !matchesLoaded.value || (price ? price.date < today : !canBulk.value)) return;
  editingDate.value = price?.date ?? null;
  resetForm({ values: {
    original_price: price?.original_price ?? NaN,
    final_price: price?.final_price ?? NaN,
    extra_person_price: price?.extra_person_price ?? null,
    change_extra_person_price: false,
  } });
  formOpen.value = true;
};

const onSubmit = handleSubmit(async (values) => {
  if (busy.value || !matchesLoaded.value) return;
  if (editingDate.value ? editingDate.value < today : !canBulk.value) return;
  const payload: DailyPricePayload = {
    original_price: values.original_price,
    final_price: values.final_price,
    ...(values.change_extra_person_price ? { extra_person_price: values.extra_person_price ?? null } : {}),
  };
  if (!editingDate.value && !confirm("نرخ روزهای انتخاب‌شده جایگزین شود؟")) return;
  const ok = editingDate.value
    ? await updatePrice(editingDate.value, payload)
    : await updatePrices({ ...bulkRange(), ...payload });
  if (!ok) {
    toast.add({ title: "خطا", description: mutationError.value ?? "ثبت نرخ ناموفق بود", color: "error" });
    return;
  }
  formOpen.value = false;
  toast.add({ title: "موفقیت", description: "نرخ ذخیره شد", color: "success" });
});

const removePrice = async (price: AdminDailyPrice) => {
  if (busy.value || !matchesLoaded.value || price.date < today || !confirm("نرخ این روز حذف شود؟")) return;
  const ok = await deletePrice(price.date);
  toast.add({ title: ok ? "موفقیت" : "خطا", description: ok ? "نرخ حذف شد" : mutationError.value ?? "حذف نرخ ناموفق بود", color: ok ? "success" : "error" });
};

const removeBulk = async () => {
  if (busy.value || !canBulk.value || !confirm("نرخ تمام روزهای انتخاب‌شده حذف شود؟")) return;
  const ok = await deletePrices(bulkRange());
  toast.add({ title: ok ? "موفقیت" : "خطا", description: ok ? "نرخ‌ها حذف شدند" : mutationError.value ?? "حذف نرخ‌ها ناموفق بود", color: ok ? "success" : "error" });
};
</script>
