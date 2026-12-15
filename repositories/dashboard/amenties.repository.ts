import type {
  AmenitiesListResponse,
  AmenitiesMutationResponse,
  AmenitiesPayload,
  AmenitiesQuery,
  AmenitiesResponse,
} from "~~/types/amenities";

export const useAmentiesRepository = () => {
  const { post, put, del, error } = useHttp();

  const config = useRuntimeConfig();

  const getAll = (query: AmenitiesQuery = {}) => {
    return useAPIFetch<AmenitiesListResponse>(
      `${config.public.apiBase}/admin/amenities`,
      {
        key: "amenities",
        server: false,
        lazy: true,
        query: computed(() => {
          const params: AmenitiesQuery = {
            page: query.page ?? 1,
            per_page: query.per_page ?? 10,
          };

          const search = query.q?.trim();

          if (search) {
            params.q = search;
          }

          return params;
        }),
        showLoading: false,
      },
    );
  };

  const getById = (id: number) => {
    return useAPIFetch<AmenitiesResponse>(
      `${config.public.apiBase}/admin/amenities/${id}`,
      {
        key: `amenity-${id}`,
        server: false,
        lazy: true,
        showLoading: false,
      },
    );
  };

  const create = (payload: AmenitiesPayload) => {
    return post<AmenitiesMutationResponse>(
      `${config.public.apiBase}/admin/amenities`,
      payload,
    );
  };

  const update = (id: number, payload: AmenitiesPayload) => {
    return put<AmenitiesMutationResponse>(
      `${config.public.apiBase}/admin/amenities/${id}`,
      payload,
    );
  };

  const remove = (id: number) => {
    return del<AmenitiesMutationResponse>(
      `${config.public.apiBase}/admin/amenities/${id}`,
    );
  };

  return {
    getAll,
    getById,
    create,
    update,
    delete: remove,
    error,
  };
};
