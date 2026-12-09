import type {
  AmenityCategoriesListResponse,
  AmenityCategoriesQuery,
  AmenityCategory,
  AmenityCategoryPayload,
  PaginationLinks,
  PaginationMeta,
} from "~~/types/amentyCategories";
import { useAmenityCategoriesRepository } from "~~/repositories/dashboard/amentyCategories.repository";

export const useAmenityCategories = () => {
  const repository = useAmenityCategoriesRepository();

  const query = reactive<AmenityCategoriesQuery>({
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

  const categories = computed<AmenityCategory[]>(() => {
    const response = data.value as unknown as AmenityCategoriesListResponse | null;
    return response?.data ?? [];
  });

  const meta = computed<PaginationMeta | null>(() => {
    const response = data.value as unknown as AmenityCategoriesListResponse | null;
    return response?.meta ?? null;
  });

  const links = computed<PaginationLinks | null>(() => {
    const response = data.value as unknown as AmenityCategoriesListResponse | null;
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

  const createCategory = async (
    payload: AmenityCategoryPayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.create(payload);
    isSubmitting.value = false;

    if (!result) return false;

    await refresh();
    return true;
  };

  const updateCategory = async (
    id: number,
    payload: AmenityCategoryPayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.update(id, payload);
    isSubmitting.value = false;

    if (!result) return false;

    await refresh();
    return true;
  };

  const deleteCategory = async (id: number): Promise<boolean> => {
    deletingId.value = id;
    const result = await repository.delete(id);
    deletingId.value = null;

    if (!result) return false;

    await refresh();
    return true;
  };

  return {
    categories,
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
    createCategory,
    updateCategory,
    deleteCategory,
  };
};
