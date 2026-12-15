import { useConfirmDialog } from "@vueuse/core";
import type {
  AmenityCategoriesListResponse,
  AmenityCategoriesQuery,
  AmenityCategoryMutationResponse,
  AmenityCategoryPayload,
  AmenityCategoryResponse,
} from "~~/types/amentyCategories";

export const useAmenityCategoriesRepository = () => {
  const { post, put, del, error } = useHttp();

  const config = useRuntimeConfig();

  const getAll = (query: AmenityCategoriesQuery = {}) => {
    return useAPIFetch<AmenityCategoriesListResponse>(
      `${config.public.apiBase}/admin/amenity-categories`,
      {
        key: "amenity-categories",
        server: false,
        lazy: true,
        query: computed(() => {
          const params: AmenityCategoriesQuery = {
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
    return useAPIFetch<AmenityCategoryResponse>(
      `${config.public.apiBase}/admin/amenity-categories/${id}`,
      {
        key: `amenity-category-${id}`,
        server: false,
        lazy: true,
        showLoading: false,
      },
    );
  };

  const create = (payload: AmenityCategoryPayload) => {
    return post<AmenityCategoryMutationResponse>(
      `${config.public.apiBase}/admin/amenity-categories`,
      payload,
    );
  };

  const update = (id: number, payload: AmenityCategoryPayload) => {
    return put<AmenityCategoryMutationResponse>(
      `${config.public.apiBase}/admin/amenity-categories/${id}`,
      payload,
    );
  };

  const remove = (id: number) => {
    return del<AmenityCategoryMutationResponse>(
      `${config.public.apiBase}/admin/amenity-categories/${id}`,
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
