import type {
  StreetMutationResponse,
  StreetPayload,
  StreetsListResponse,
  StreetsQuery,
  StreetResponse,
} from "~~/types/streets";

const ADMIN_STREETS_PATH = "/admin/streets";

function buildAdminParams(query: StreetsQuery = {}): StreetsQuery {
  const params: StreetsQuery = {};

  const search = query.q?.trim();
  if (search) {
    params.q = search;
  }

  if (query.city_id !== undefined) {
    params.city_id = query.city_id;
  }

  if (query.page !== undefined) {
    params.page = query.page;
  }

  if (query.per_page !== undefined) {
    params.per_page = query.per_page;
  }

  return params;
}

export const useStreetsRepository = () => {
  const { get, post, put, del, error } = useHttp();

  const getAll = (query: StreetsQuery = {}) => {
    const params = computed<StreetsQuery>(() => buildAdminParams(query));

    return useAPIFetch<StreetsListResponse>(ADMIN_STREETS_PATH, {
      key: computed(
        () =>
          `admin-streets-${params.value.page ?? 1}-${params.value.per_page ?? 10}-${params.value.q ?? ""}-${params.value.city_id ?? ""}`,
      ),
      query: params,
      showLoading: false,
    });
  };

  const getById = (id: number) => {
    return useAPIFetch<StreetResponse>(`${ADMIN_STREETS_PATH}/${id}`, {
      key: `admin-street-${id}`,
      showLoading: false,
    });
  };

  const show = (id: number) => {
    return get<StreetResponse>(`${ADMIN_STREETS_PATH}/${id}`, {
      showLoading: false,
    });
  };

  const create = (payload: StreetPayload) => {
    return post<StreetMutationResponse>(ADMIN_STREETS_PATH, payload as Record<string, unknown>);
  };

  const update = (id: number, payload: StreetPayload) => {
    return put<StreetMutationResponse>(
      `${ADMIN_STREETS_PATH}/${id}`,
      payload as Record<string, unknown>,
    );
  };

  const remove = (id: number) => {
    return del<StreetMutationResponse>(`${ADMIN_STREETS_PATH}/${id}`);
  };

  return {
    getAll,
    getById,
    show,
    create,
    update,
    delete: remove,
    error,
  };
};
