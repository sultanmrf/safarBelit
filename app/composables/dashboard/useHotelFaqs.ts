import type { HotelCustomFaq, HotelCustomFaqPayload } from "~~/types/hotel/admin-faqs";
import { useHotelFaqsRepository } from "~~/repositories/dashboard/hotel-faqs.repository";

export const useHotelFaqs = (hotelId: MaybeRefOrGetter<number | undefined>) => {
  const repository = useHotelFaqsRepository();
  const items = ref<HotelCustomFaq[]>([]);
  const loading = ref(false);
  const isSubmitting = ref(false);
  const togglingId = ref<number | null>(null);
  const listError = ref<string | null>(null);
  const resolvedHotelId = computed(() => {
    const id = toValue(hotelId);
    return typeof id === "number" && Number.isSafeInteger(id) && id > 0 ? id : null;
  });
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
    const currentHotelId = resolvedHotelId.value;
    if (!currentHotelId) {
      items.value = [];
      listError.value = null;
      return;
    }
    if (loading.value) return;
    loading.value = true;
    listError.value = null;
    try {
      const result = await repository.list(currentHotelId);
      if (result) {
        items.value = result.data.custom_items;
      } else {
        items.value = [];
        listError.value = mutationError.value ?? "خطا در دریافت سؤالات متداول";
      }
    } finally {
      loading.value = false;
    }
  };

  const saveItem = async (id: number | null, payload: HotelCustomFaqPayload) => {
    const currentHotelId = resolvedHotelId.value;
    if (isSubmitting.value || loading.value || !currentHotelId) return false;
    isSubmitting.value = true;
    try {
      const result = id === null
        ? await repository.create(currentHotelId, payload)
        : await repository.update(currentHotelId, id, payload);
      if (!result?.data) return false;
      await fetchItems();
      return true;
    } finally {
      isSubmitting.value = false;
    }
  };

  const setItemActive = async (id: number, isActive: boolean) => {
    debugger;
    const currentHotelId = resolvedHotelId.value;
    if (isSubmitting.value || loading.value || !currentHotelId) return false;
    isSubmitting.value = true;
    togglingId.value = id;
    try {
      const result = await repository.update(currentHotelId, id, { is_active: isActive });
      if (!result?.data) return false;
      await fetchItems();
      return true;
    } finally {
      togglingId.value = null;
      isSubmitting.value = false;
    }
  };

  const deleteItem = async (id: number) => {
    const currentHotelId = resolvedHotelId.value;
    if (isSubmitting.value || loading.value || !currentHotelId) return false;
    isSubmitting.value = true;
    try {
      const result = await repository.destroy(currentHotelId, id);
      if (!result) return false;
      await fetchItems();
      return true;
    } finally {
      isSubmitting.value = false;
    }
  };

  watch(
    () => resolvedHotelId.value,
    fetchItems,
    { immediate: true },
  );

  return {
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
  };
};
