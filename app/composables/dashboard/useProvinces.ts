import type {
  Province,
  ProvincesListResponse,
  ProvincePayload,
  ProvincesQuery,
  PaginationLinks,
  PaginationMeta,
} from "~~/types/provinces";
import { useProvincesRepository } from "~~/repositories/dashboard/provinces.repository";

export const useProvinces = () => {
  const repository = useProvincesRepository();

  const query = reactive<ProvincesQuery>({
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

  const provinces = computed<Province[]>(() => {
    const response = data.value as unknown as ProvincesListResponse | null;
    return response?.data ?? [];
  });

  const meta = computed<PaginationMeta | null>(() => {
    const response = data.value as unknown as ProvincesListResponse | null;
    return response?.meta ?? null;
  });

  const links = computed<PaginationLinks | null>(() => {
    const response = data.value as unknown as ProvincesListResponse | null;
    return response?.links ?? null;
  });

  const search = ref(query.q ?? "");

  const applySearch = useDebounceFn(() => {
    query.q = search.value.trim();
    query.page = 1;
  }, 400);

  watch(search, () => applySearch());

  const isSubmitting = ref(false);
  const deletingId = ref<number | null>(null);

  const goToPage = (page: number) => {
    if (!meta.value) return;
    if (page < 1 || page > meta.value.last_page) return;
    if (page === meta.value.current_page) return;
    query.page = page;
  };

  const createProvince = async (
    payload: ProvincePayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.create(payload);
    isSubmitting.value = false;

    if (!result) return false;

    await refresh();
    return true;
  };

  const updateProvince = async (
    id: number,
    payload: ProvincePayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.update(id, payload);
    isSubmitting.value = false;

    if (!result) return false;

    await refresh();
    return true;
  };

  const deleteProvince = async (id: number): Promise<boolean> => {
    deletingId.value = id;
    const result = await repository.delete(id);
    deletingId.value = null;

    if (!result) return false;

    await refresh();
    return true;
  };

  return {
    provinces,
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
    createProvince,
    updateProvince,
    deleteProvince,
  };
};
