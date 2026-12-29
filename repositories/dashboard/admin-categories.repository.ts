import type { AdminCategoryResource, AdminCategoryPayload, AdminCategoriesListResponse, AdminCategoryResponse } from "~~/types/admin-category";

export const useAdminCategoriesRepository = (resource: AdminCategoryResource) => {
  const { get, post, put, patch, del, error } = useHttp();
  const path = `/admin/${resource}`;

  const list = (page: number) =>
    get<AdminCategoriesListResponse>(path, { params: { page }, showLoading: false });

  const show = (id: number) =>
    get<AdminCategoryResponse>(`${path}/${id}`, { showLoading: false });

  const create = (payload: AdminCategoryPayload) =>
    post<AdminCategoryResponse>(path, payload);

  const update = (id: number, payload: Partial<AdminCategoryPayload>) =>
    put<AdminCategoryResponse>(`${path}/${id}`, payload);

  const patchCategory = (id: number, payload: Partial<AdminCategoryPayload>) =>
    patch<AdminCategoryResponse>(`${path}/${id}`, payload);

  const destroy = (id: number) =>
    del<{ data: unknown; message: string }>(`${path}/${id}`);

  return { list, show, create, update, patchCategory, destroy, error };
};
