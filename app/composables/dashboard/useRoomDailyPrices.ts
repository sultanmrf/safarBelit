import type { AdminDailyPrice, DailyPriceRange, DailyPriceBulkRange, DailyPricePayload } from "~~/types/hotel/admin-daily-price";
import { useRoomDailyPricesRepository } from "~~/repositories/dashboard/room-daily-prices.repository";

export const useRoomDailyPrices = (hotelId: number, roomId: number) => {
  const repository = useRoomDailyPricesRepository();
  const prices = ref<AdminDailyPrice[]>([]);
  const loading = ref(false);
  const isSubmitting = ref(false);
  const listError = ref<string | null>(null);
  const loadedRange = ref<DailyPriceRange | null>(null);
  const loadedPlanId = ref<number | null>(null);

  const mutationError = computed(() => {
    const error = repository.error.value;
    if (typeof error === "string") return error;
    if (error && typeof error === "object") {
      const record = error as { message?: string; errors?: Record<string, string[]> };
      const key = Object.keys(record.errors ?? {})[0];
      return (key ? record.errors?.[key]?.[0] : undefined)
        ?? record.message ?? "خطا در ارتباط با سرور";
    }
    return null;
  });

  const fetchPrices = async (mealPlanId: number, range: DailyPriceRange) => {
    if (![hotelId, roomId, mealPlanId].every((id) => Number.isSafeInteger(id) && id > 0) || loading.value) return;
    loading.value = true;
    listError.value = null;
    prices.value = [];
    loadedRange.value = null;
    loadedPlanId.value = null;
    const result = await repository.list(hotelId, roomId, mealPlanId, range);
    if (result) {
      prices.value = result.data;
      loadedRange.value = { ...range };
      loadedPlanId.value = mealPlanId;
    } else {
      listError.value = mutationError.value ?? "خطا در دریافت نرخ‌ها";
    }
    loading.value = false;
  };

  const mutate = async (action: () => Promise<unknown>) => {
    const planId = loadedPlanId.value;
    const range = loadedRange.value;
    if (!planId || !range || loading.value || isSubmitting.value) return false;
    isSubmitting.value = true;
    try {
      const result = await action();
      if (!result) return false;
      await fetchPrices(planId, range);
      return true;
    } finally {
      isSubmitting.value = false;
    }
  };

  const updatePrice = (date: string, payload: DailyPricePayload) =>
    mutate(() => repository.update(hotelId, roomId, loadedPlanId.value!, date, payload));

  const updatePrices = (payload: DailyPriceBulkRange & DailyPricePayload) =>
    mutate(() => repository.bulkUpdate(hotelId, roomId, loadedPlanId.value!, payload));

  const deletePrice = (date: string) =>
    mutate(() => repository.destroy(hotelId, roomId, loadedPlanId.value!, date));

  const deletePrices = (range: DailyPriceBulkRange) =>
    mutate(() => repository.bulkDestroy(hotelId, roomId, loadedPlanId.value!, range));

  return { prices, loading, isSubmitting, listError, mutationError, loadedRange, loadedPlanId, fetchPrices, updatePrice, updatePrices, deletePrice, deletePrices };
};
