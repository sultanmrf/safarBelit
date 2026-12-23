import type {
  CitiesListResponse,
  CityMutationResponse,
  CityPayload,
  CitiesQuery,
  CityResponse,
} from "~~/types/cities";
import type { MediaDeleteResponse, MediaMutationResponse } from "~~/types/media";

export const useCitiesRepository = () => {
  const { post, put, del, error } = useHttp();
  const config = useRuntimeConfig();

  const baseUrl = `${config.public.apiBase}/admin/cities`;

  const featuredImageUrl = (id: number) =>
    `${baseUrl}/${id}/featured-image`;

  const getAll = (query: CitiesQuery = {}) => {
    const params = computed<CitiesQuery>(() => {
      const result: CitiesQuery = {
        page: query.page ?? 1,
        per_page: query.per_page ?? 10,
      };

      const search = query.q?.trim();
      if (search) {
        result.q = search;
      }

      return result;
    });

    return useAPIFetch<CitiesListResponse>(baseUrl, {
      key: computed(
        () =>
          `admin-cities-${params.value.page}-${params.value.per_page}-${params.value.q ?? ""}`,
      ),
      query: params,
      showLoading: false,
    });
  };

  const getById = (id: number) => {
    return useAPIFetch<CityResponse>(`${baseUrl}/${id}`, {
      key: `admin-city-${id}`,
      showLoading: false,
    });
  };

  const create = (payload: CityPayload) => {
    return post<CityMutationResponse>(baseUrl, payload);
  };

  const update = (id: number, payload: CityPayload) => {
    return put<CityMutationResponse>(`${baseUrl}/${id}`, payload);
  };

  const remove = (id: number) => {
    return del<CityMutationResponse>(`${baseUrl}/${id}`);
  };

  const uploadFeaturedImage = (id: number, file: File) => {
    const body = new FormData();
    body.append("file", file);

    return post<MediaMutationResponse>(featuredImageUrl(id), body);
  };

  const deleteFeaturedImage = (id: number) => {
    return del<MediaDeleteResponse>(featuredImageUrl(id));
  };

  return {
    getAll,
    getById,
    create,
    update,
    delete: remove,
    uploadFeaturedImage,
    deleteFeaturedImage,
    error,
  };
};