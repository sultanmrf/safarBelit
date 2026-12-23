import type {
  PaginationLinks,
  PaginationMeta,
} from "~~/types/common/pagination";
import type {
  AdminHotelType,
  AdminHotelTypePayload,
  AdminHotelTypesListResponse,
  AdminHotelTypesQuery,
} from "~~/types/hotel_type";
import { useHotelTypesRepository } from "~~/repositories/dashboard/hotel-types.repository";

export const useHotelTypes = () => {
  const repository = useHotelTypesRepository();

  const query = reactive<AdminHotelTypesQuery>({
    q: "",
    page: 1,
    per_page: 10,
  });

  const {
    data,
    pending,
    error: fetchError,
    refresh,
  } = repository.getAll(query);

  const { error: mutationError } = repository;

  const hotelTypes = computed<AdminHotelType[]>(() => {
    const response = data.value as unknown as AdminHotelTypesListResponse | null;
    return response?.data ?? [];
  });

  const meta = computed<PaginationMeta | null>(() => {
    const response = data.value as unknown as AdminHotelTypesListResponse | null;
    return response?.meta ?? null;
  });

  const links = computed<PaginationLinks | null>(() => {
    const response = data.value as unknown as AdminHotelTypesListResponse | null;
    return response?.links ?? null;
  });

  const search = ref(query.q ?? "");

  const applySearch = useDebounceFn(() => {
    query.q = search.value.trim();
    query.page = 1;
  }, 300);

  watch(search, () => applySearch());

  const isSubmitting = ref(false);
  const deletingId = ref<number | null>(null);

  const goToPage = (page: number) => {
    if (!meta.value) return;
    if (page < 1 || page > meta.value.last_page) return;
    if (page === meta.value.current_page) return;
    query.page = page;
  };

  const createHotelType = async (
    payload: AdminHotelTypePayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.create(payload);
    isSubmitting.value = false;

    if (!result) return false;

    await refresh();
    return true;
  };

  const updateHotelType = async (
    id: number,
    payload: AdminHotelTypePayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.update(id, payload);
    isSubmitting.value = false;

    if (!result) return false;

    await refresh();
    return true;
  };

  const deleteHotelType = async (id: number): Promise<boolean> => {
    deletingId.value = id;
    const result = await repository.delete(id);
    deletingId.value = null;

    if (!result) return false;

    await refresh();
    return true;
  };

  return {
    hotelTypes,
    meta,
    links,
    loading: pending,
    fetchError,
    mutationError,
    search,
    isSubmitting,
    deletingId,
    refresh,
    goToPage,
    createHotelType,
    updateHotelType,
    deleteHotelType,
  };
};