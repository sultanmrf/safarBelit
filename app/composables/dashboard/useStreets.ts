import type {
  PaginationLinks,
  PaginationMeta,
  Street,
  StreetPayload,
  StreetsListResponse,
  StreetsQuery,
} from "~~/types/streets";
import { useStreetsRepository } from "~~/repositories/dashboard/streets.repository";

function isStreet(
  value: Street | Record<string, never>,
): value is Street {
  return (
    typeof (value as Street).id === "number" &&
    typeof (value as Street).name === "string"
  );
}

function readApiErrorMessage(error: unknown): string | null {
  if (!error) {
    return null;
  }

  if (typeof error === "string") {
    return error;
  }

  if (typeof error === "object") {
    const record = error as {
      message?: unknown;
      errors?: Record<string, string[]>;
    };

    if (typeof record.message === "string" && record.message.trim()) {
      return record.message;
    }

    if (record.errors) {
      const firstKey = Object.keys(record.errors)[0];
      const firstMessage = firstKey
        ? record.errors[firstKey]?.[0]
        : undefined;
      if (firstMessage) {
        return firstMessage;
      }
    }
  }

  return "خطا در ارتباط با سرور";
}

export const useStreets = (options: { perPage?: number } = {}) => {
  const repository = useStreetsRepository();

  const query = reactive<StreetsQuery>({
    q: "",
    page: 1,
    per_page: options.perPage ?? 10,
  });

  const {
    data,
    pending,
    error: fetchError,
    refresh,
  } = repository.getAll(query);

  const selectedCityId = ref<number | "all">("all");

  const streets = computed<Street[]>(() => {
    const response = data.value as unknown as StreetsListResponse | null;
    return response?.data ?? [];
  });

  const meta = computed<PaginationMeta | null>(() => {
    const response = data.value as unknown as StreetsListResponse | null;
    return response?.meta ?? null;
  });

  const links = computed<PaginationLinks | null>(() => {
    const response = data.value as unknown as StreetsListResponse | null;
    return response?.links ?? null;
  });

  const mutationMessage = computed(() =>
    readApiErrorMessage(repository.error.value),
  );

  const search = ref(query.q ?? "");

  const applySearch = useDebounceFn(() => {
    query.q = search.value.trim();
    query.page = 1;
  }, 400);

  watch(search, () => applySearch());

  watch(selectedCityId, (cityId) => {
    query.city_id = cityId === "all" ? undefined : cityId;
    query.page = 1;
  });

  const isSubmitting = ref(false);
  const deletingId = ref<number | null>(null);

  const goToPage = (page: number) => {
    if (!meta.value) return;
    if (page < 1 || page > meta.value.last_page) return;
    if (page === meta.value.current_page) return;
    query.page = page;
  };

  const createStreet = async (payload: StreetPayload): Promise<Street | null> => {
    isSubmitting.value = true;
    const result = await repository.create(payload);
    isSubmitting.value = false;

    const created = result?.data;
    if (!created || !isStreet(created)) {
      return null;
    }

    await refresh();
    return created;
  };

  const updateStreet = async (
    id: number,
    payload: StreetPayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.update(id, payload);
    isSubmitting.value = false;

    if (!result) return false;

    await refresh();
    return true;
  };

  const deleteStreet = async (id: number): Promise<boolean> => {
    deletingId.value = id;
    const result = await repository.delete(id);
    deletingId.value = null;

    if (!result) return false;

    await refresh();
    return true;
  };

  return {
    streets,
    meta,
    links,
    loading: pending,
    fetchError,
    mutationMessage,
    search,
    selectedCityId,
    isSubmitting,
    deletingId,
    refresh,
    goToPage,
    createStreet,
    updateStreet,
    deleteStreet,
  };
};
