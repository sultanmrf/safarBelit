import type {
  Amenities,
  AmenitiesListResponse,
  AmenitiesPayload,
  AmenitiesQuery,
  PaginationLinks,
  PaginationMeta,
} from "~~/types/amenities";
import type {
  AmenityCategoriesListResponse,
  AmenityCategoriesQuery,
  AmenityCategory,
} from "~~/types/amentyCategories";
import type { MediaResource } from "~~/types/media";
import { useAmentiesRepository } from "~~/repositories/dashboard/amenties.repository";
import { useAmenityCategoriesRepository } from "~~/repositories/dashboard/amentyCategories.repository";

export const useAmenties = () => {
  const repository = useAmentiesRepository();

  const query = reactive<AmenitiesQuery>({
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

  const amenities = computed<Amenities[]>(() => {
    const response = data.value as unknown as AmenitiesListResponse | null;
    return response?.data ?? [];
  });

  const meta = computed<PaginationMeta | null>(() => {
    const response = data.value as unknown as AmenitiesListResponse | null;
    return response?.meta ?? null;
  });

  const links = computed<PaginationLinks | null>(() => {
    const response = data.value as unknown as AmenitiesListResponse | null;
    return response?.links ?? null;
  });

  const search = ref(query.q ?? "");

  const applySearch = useDebounceFn(() => {
    query.q = search.value.trim();
    query.page = 1;
  }, 400);

  watch(search, () => applySearch());

  const categoriesRepository = useAmenityCategoriesRepository();

  const categoriesQuery = reactive<AmenityCategoriesQuery>({
    page: 1,
    per_page: 100,
  });

  const { data: categoriesData, pending: categoriesLoading } =
    categoriesRepository.getAll(categoriesQuery);

  const categories = computed<AmenityCategory[]>(() => {
    const response = categoriesData.value as unknown as
      | AmenityCategoriesListResponse
      | null;
    return response?.data ?? [];
  });

  const categoryOptions = computed(() =>
    categories.value.map((category) => ({
      label: category.name,
      value: category.id,
    })),
  );

  const isSubmitting = ref(false);
  const deletingId = ref<number | null>(null);
  const isUploadingImage = ref(false);

  const goToPage = (page: number) => {
    if (!meta.value) return;
    if (page < 1 || page > meta.value.last_page) return;
    if (page === meta.value.current_page) return;
    query.page = page;
  };

  const createAmenity = async (
    payload: AmenitiesPayload,
  ): Promise<Amenities | null> => {
    isSubmitting.value = true;
    const result = await repository.create(payload);
    isSubmitting.value = false;

    const created = result?.data;
    if (!created || !("id" in created) || typeof (created as Amenities).id !== "number") {
      return null;
    }

    await refresh();
    return created as Amenities;
  };

  const updateAmenity = async (
    id: number,
    payload: AmenitiesPayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.update(id, payload);
    isSubmitting.value = false;

    if (!result) return false;

    await refresh();
    return true;
  };

  const deleteAmenity = async (id: number): Promise<boolean> => {
    deletingId.value = id;
    const result = await repository.delete(id);
    deletingId.value = null;

    if (!result) return false;

    await refresh();
    return true;
  };

  const uploadAmenityImage = async (
    id: number,
    file: File,
  ): Promise<MediaResource | null> => {
    isUploadingImage.value = true;
    const result = await repository.uploadImage(id, file);
    isUploadingImage.value = false;

    if (!result?.data) return null;
    return result.data;
  };

  const removeAmenityImage = async (id: number): Promise<boolean> => {
    isUploadingImage.value = true;
    const result = await repository.deleteImage(id);
    isUploadingImage.value = false;

    return !!result;
  };

  return {
    amenities,
    categories,
    categoryOptions,
    categoriesLoading,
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
    createAmenity,
    updateAmenity,
    deleteAmenity,
    uploadAmenityImage,
    removeAmenityImage,
  };
};
