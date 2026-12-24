import type {
  AmenitiesListResponse,
  AmenitiesMutationResponse,
  AmenitiesPayload,
  AmenitiesQuery,
  AmenitiesResponse,
} from "~~/types/amenities";
import type {
  MediaDeleteResponse,
  MediaMutationResponse,
} from "~~/types/media";

export const useAmentiesRepository = () => {
  const { get, post, put, del, error } = useHttp();

  const config = useRuntimeConfig();

  const baseUrl = `${config.public.apiBase}/admin/amenities`;

  const imageUrl = (id: number) => `${baseUrl}/${id}/image`;

  const getAll = (query: AmenitiesQuery = {}) => {
    return useAPIFetch<AmenitiesListResponse>(
      baseUrl,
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

  const list = (query: AmenitiesQuery = {}) => {
    const params: AmenitiesQuery = {
      page: query.page ?? 1,
      per_page: query.per_page ?? 100,
    };

    const search = query.q?.trim();
    if (search) {
      params.q = search;
    }

    return get<AmenitiesListResponse>(baseUrl, {
      params,
      showLoading: false,
    });
  };

  const getById = (id: number) => {
    return useAPIFetch<AmenitiesResponse>(
      `${baseUrl}/${id}`,
      {
        key: `amenity-${id}`,
        showLoading: false,
      },
    );
  };

  const create = (payload: AmenitiesPayload) => {
    return post<AmenitiesMutationResponse>(baseUrl, payload);
  };

  const update = (id: number, payload: AmenitiesPayload) => {
    return put<AmenitiesMutationResponse>(
      `${baseUrl}/${id}`,
      payload,
    );
  };

  const remove = (id: number) => {
    return del<AmenitiesMutationResponse>(`${baseUrl}/${id}`);
  };

  const uploadImage = (id: number, file: File) => {
    const body = new FormData();
    body.append("file", file);

    return post<MediaMutationResponse>(imageUrl(id), body);
  };

  const deleteImage = (id: number) => {
    return del<MediaDeleteResponse>(imageUrl(id));
  };

  return {
    getAll,
    list,
    getById,
    create,
    update,
    delete: remove,
    uploadImage,
    deleteImage,
    error,
  };
};
