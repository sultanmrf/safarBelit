import type { HotelPolicy, HotelPolicyPayload } from "~~/types/hotel/admin-policies";
import type { PaginationMeta } from "~~/types/common/pagination";
import { useHotelPoliciesRepository } from "~~/repositories/dashboard/hotel-policies.repository";

export const useHotelPolicies = (hotelId: MaybeRefOrGetter<number | undefined>) => {
  const repository = useHotelPoliciesRepository();
  const items = ref<HotelPolicy[]>([]);
  const meta = ref<PaginationMeta | null>(null);
  const page = ref(1);
  const loading = ref(false);
  const isSubmitting = ref(false);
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
      meta.value = null;
      listError.value = null;
      return;
    }
    if (loading.value) return;
    loading.value = true;
    listError.value = null;
    const result = await repository.list(currentHotelId, page.value);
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

  const saveItem = async (id: number | null, payload: HotelPolicyPayload) => {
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
    () => [resolvedHotelId.value, page.value] as const,
    fetchItems,
    { immediate: true },
  );

  return { items, meta, page, loading, isSubmitting, listError, mutationError, fetchItems, saveItem, deleteItem };
};
