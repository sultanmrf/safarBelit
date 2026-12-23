import type {
  AdminHotelResponse,
  AdminHotelsListResponse,
  HotelMutationResponse,
  HotelPayload,
  HotelsAdminQuery,
} from "~~/types/hotel/admin";

const ADMIN_HOTELS_PATH = "/admin/hotels";

function buildAdminParams(
  query: HotelsAdminQuery = {},
): HotelsAdminQuery {
  const params: HotelsAdminQuery = {};
debugger;
  const search = query.q?.trim();
  if (search) {
    params.q = search;
  }

  if (query.city_id !== undefined) {
    params.city_id = query.city_id;
  }

  if (query.is_hunt !== undefined) {
    params.is_hunt = query.is_hunt;
  }

  if (query.is_active !== undefined) {
    params.is_active = query.is_active;
  }

  if (query.is_published !== undefined) {
    params.is_published = query.is_published;
  }

  if (query.page !== undefined) {
    params.page = query.page;
  }

  if (query.per_page !== undefined) {
    params.per_page = query.per_page;
  }

  return params;
}

export const useAdminHotelsRepository = () => {
  const { get, post, put, error } = useHttp();

  const list = (query: HotelsAdminQuery = {}) => {
    return get<AdminHotelsListResponse>(ADMIN_HOTELS_PATH, {
      params: buildAdminParams({
        page: query.page ?? 1,
        per_page: query.per_page ?? 100,
        ...query,
      }),
      showLoading: false,
    });
  };

  const getAll = (query: HotelsAdminQuery = {}) => {
    return useAPIFetch<AdminHotelsListResponse>(ADMIN_HOTELS_PATH, {
      key: "admin-hotels",
      query: computed(() =>
        buildAdminParams({
          page: query.page ?? 1,
          per_page: query.per_page ?? 100,
          ...query,
        }),
      ),
      showLoading: false,
    });
  };

  const getById = (id: number) => {
    return useAPIFetch<AdminHotelResponse>(`${ADMIN_HOTELS_PATH}/${id}`, {
      key: `admin-hotel-${id}`,
      showLoading: false,
    });
  };

  const show = (id: number) => {
    return get<AdminHotelResponse>(`${ADMIN_HOTELS_PATH}/${id}`, {
      showLoading: false,
    });
  };

  const create = (payload: HotelPayload) => {
    return post<HotelMutationResponse>(ADMIN_HOTELS_PATH, payload);
  };

  const update = (id: number, payload: HotelPayload) => {
    return put<HotelMutationResponse>(`${ADMIN_HOTELS_PATH}/${id}`, payload);
  };

  return {
    list,
    getAll,
    getById,
    show,
    create,
    update,
    error,
  };
};