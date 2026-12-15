import type {
  ProvincesListResponse,
  ProvinceMutationResponse,
  ProvincePayload,
  ProvincesQuery,
  ProvinceResponse,
} from "~~/types/provinces";

export const useProvincesRepository = () => {
  const { post, put, del, error } = useHttp();

  const config = useRuntimeConfig();

  const getAll = (query: ProvincesQuery = {}) => {
    return useAPIFetch<ProvincesListResponse>(
      `${config.public.apiBase}/admin/provinces`,
      {
        key: "provinces",
        server: false,
        lazy: true,
        query: computed(() => {
          const params: ProvincesQuery = {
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
    return useAPIFetch<ProvinceResponse>(
      `${config.public.apiBase}/admin/provinces/${id}`,
      {
        key: `province-${id}`,
        server: false,
        lazy: true,
        showLoading: false,
      },
    );
  };

  const create = (payload: ProvincePayload) => {
    return post<ProvinceMutationResponse>(
      `${config.public.apiBase}/admin/provinces`,
      payload,
    );
  };

  const update = (id: number, payload: ProvincePayload) => {
    return put<ProvinceMutationResponse>(
      `${config.public.apiBase}/admin/provinces/${id}`,
      payload,
    );
  };

  const remove = (id: number) => {
    return del<ProvinceMutationResponse>(
      `${config.public.apiBase}/admin/provinces/${id}`,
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
