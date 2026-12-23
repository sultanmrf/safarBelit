import type {
  AdminHotelTypeMutationResponse,
  AdminHotelTypePayload,
  AdminHotelTypeResponse,
  AdminHotelTypesListResponse,
  AdminHotelTypesQuery,
  HotelTypesPublicListResponse,
} from "~~/types/hotel_type";

export const useHotelTypesRepository = () => {
  const { post, put, del, error } = useHttp();
  const config = useRuntimeConfig();

  const publicBaseUrl = `${config.public.apiBase}/hotel-types`;
  const adminBaseUrl = `${config.public.apiBase}/admin/hotel-types`;

  const getPublicAll = (query: AdminHotelTypesQuery = {}) => {
    return useAPIFetch<HotelTypesPublicListResponse>(publicBaseUrl, {
      key: "hotel-types-public",
      query: computed(() => ({
        page: query.page ?? 1,
        per_page: query.per_page ?? 100,
        ...(query.q?.trim() ? { q: query.q.trim() } : {}),
      })),
      showLoading: false,
    });
  };

  const getAll = (query: AdminHotelTypesQuery = {}) => {
    return useAPIFetch<AdminHotelTypesListResponse>(adminBaseUrl, {
      key: "admin-hotel-types",
      query: computed(() => {
        const params: AdminHotelTypesQuery = {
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
    });
  };

  const getById = (id: number) => {
    return useAPIFetch<AdminHotelTypeResponse>(`${adminBaseUrl}/${id}`, {
      key: `admin-hotel-type-${id}`,
      showLoading: false,
    });
  };

  const create = (payload: AdminHotelTypePayload) => {
    return post<AdminHotelTypeMutationResponse>(adminBaseUrl, payload);
  };

  const update = (id: number, payload: AdminHotelTypePayload) => {
    return put<AdminHotelTypeMutationResponse>(`${adminBaseUrl}/${id}`, payload);
  };

  const remove = (id: number) => {
    return del<AdminHotelTypeMutationResponse>(`${adminBaseUrl}/${id}`);
  };

  return {
    getPublicAll,
    getAll,
    getById,
    create,
    update,
    delete: remove,
    error,
  };
};