import type {
  City,
  CitiesListResponse,
  CityPayload,
  CitiesQuery,
  PaginationLinks,
  PaginationMeta,
} from "~~/types/cities";
import type { MediaResource } from "~~/types/media";
import { useCitiesRepository } from "~~/repositories/dashboard/cities.repository";

export const useCities = (options: { perPage?: number } = {}) => {
  const repository = useCitiesRepository();

  const query = reactive<CitiesQuery>({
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

  const { error: mutationError } = repository;

  const cities = computed<City[]>(() => {
    const response = data.value as unknown as CitiesListResponse | null;
    return response?.data ?? [];
  });

  const meta = computed<PaginationMeta | null>(() => {
    const response = data.value as unknown as CitiesListResponse | null;
    return response?.meta ?? null;
  });

  const links = computed<PaginationLinks | null>(() => {
    const response = data.value as unknown as CitiesListResponse | null;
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
  const isUploadingImage = ref(false);

  const goToPage = (page: number) => {
    if (!meta.value) return;
    if (page < 1 || page > meta.value.last_page) return;
    if (page === meta.value.current_page) return;
    query.page = page;
  };

  const createCity = async (payload: CityPayload): Promise<City | null> => {
    isSubmitting.value = true;
    const result = await repository.create(payload);
    isSubmitting.value = false;

    const created = result?.data;
    if (!created || !("id" in created) || typeof created.id !== "number") {
      return null;
    }

    await refresh();
    return created;
  };

  const updateCity = async (
    id: number,
    payload: CityPayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.update(id, payload);
    isSubmitting.value = false;

    if (!result) return false;

    await refresh();
    return true;
  };

  const deleteCity = async (id: number): Promise<boolean> => {
    deletingId.value = id;
    const result = await repository.delete(id);
    deletingId.value = null;

    if (!result) return false;

    await refresh();
    return true;
  };

  const uploadCityFeaturedImage = async (
    id: number,
    file: File,
  ): Promise<MediaResource | null> => {
    isUploadingImage.value = true;
    const result = await repository.uploadFeaturedImage(id, file);
    isUploadingImage.value = false;

    if (!result?.data) return null;

    return result.data;
  };

  const removeCityFeaturedImage = async (id: number): Promise<boolean> => {
    isUploadingImage.value = true;
    const result = await repository.deleteFeaturedImage(id);
    isUploadingImage.value = false;

    return !!result;
  };

  return {
    cities,
    meta,
    links,
    loading: pending,
    fetchError,
    mutationError,
    search,
    isSubmitting,
    deletingId,
    isUploadingImage,
    refresh,
    goToPage,
    createCity,
    updateCity,
    deleteCity,
    uploadCityFeaturedImage,
    removeCityFeaturedImage,
  };
};