import type { ChildAgeRange, ChildAgeRangePayload } from "~~/types/hotel/admin-child-age-ranges";
import type { PaginationMeta } from "~~/types/common/pagination";
import { useChildAgeRangesRepository } from "~~/repositories/dashboard/hotel-child-age-ranges.repository";

export const useChildAgeRanges = (hotelId: number) => {
  const repository = useChildAgeRangesRepository();
  const items = ref<ChildAgeRange[]>([]);
  const meta = ref<PaginationMeta | null>(null);
  const page = ref(1);
  const loading = ref(false);
  const isSubmitting = ref(false);
  const listError = ref<string | null>(null);
  const mutationError = computed(() => {
    const error = repository.error.value;
    if (typeof error === "string") return error;
    if (error && typeof error === "object") {
      const record = error as { message?: string; errors?: Record<string, string[]> };
      const firstKey = Object.keys(record.errors ?? {})[0];
      return (firstKey ? record.errors?.[firstKey]?.[0] : undefined)
        ?? record.message ?? "خطا در ارتباط با سرور";
    }
    return null;
  });

  const fetchItems = async () => {
    if (!Number.isSafeInteger(hotelId) || hotelId <= 0 || loading.value) return;
    loading.value = true;
    listError.value = null;
    const result = await repository.list(hotelId, page.value);
    if (result) {
      items.value = result.data;
      meta.value = result.meta;
      if (!items.value.length && page.value > 1) page.value--;
    } else {
      items.value = [];
      meta.value = null;
      listError.value = mutationError.value ?? "خطا در دریافت اطلاعات";
    }
    loading.value = false;
  };

  const saveItem = async (id: number | null, payload: ChildAgeRangePayload) => {
    if (isSubmitting.value || loading.value || !Number.isSafeInteger(hotelId) || hotelId <= 0) return false;
    isSubmitting.value = true;
    try {
      const result = id === null
        ? await repository.create(hotelId, payload)
        : await repository.update(hotelId, id, payload);
      if (!result?.data) return false;
      await fetchItems();
      return true;
    } finally {
      isSubmitting.value = false;
    }
  };

  const deleteItem = async (id: number) => {
    if (isSubmitting.value || loading.value || !Number.isSafeInteger(hotelId) || hotelId <= 0) return false;
    isSubmitting.value = true;
    try {
      const result = await repository.destroy(hotelId, id);
      if (!result) return false;
      await fetchItems();
      return true;
    } finally {
      isSubmitting.value = false;
    }
  };

  watch(page, fetchItems, { immediate: true });

  return { items, meta, page, loading, isSubmitting, listError, mutationError, fetchItems, saveItem, deleteItem };
};
