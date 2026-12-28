import type {
  AdminHotelResponse,
  AdminHotelsListResponse,
  HotelMutationResponse,
  HotelPayload,
  HotelsAdminQuery,
} from "~~/types/hotel/admin";
import type {
  MediaDeleteResponse,
  MediaMutationResponse,
} from "~~/types/media";

const ADMIN_HOTELS_PATH = "/admin/hotels";

function buildAdminParams(
  query: HotelsAdminQuery = {},
): HotelsAdminQuery {
  const params: HotelsAdminQuery = {};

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

export interface HotelAmenityMutationResponse {
  data: Record<string, never> | unknown;
  message: string;
}

export const useAdminHotelsRepository = () => {
  const { get, post, put, del, error } = useHttp();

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

  const attachAmenity = (hotelId: number, amenityId: number) => {
    return post<HotelAmenityMutationResponse>(
      `${ADMIN_HOTELS_PATH}/${hotelId}/amenities/${amenityId}`,
    );
  };

  const detachAmenity = (hotelId: number, amenityId: number) => {
    return del<HotelAmenityMutationResponse>(
      `${ADMIN_HOTELS_PATH}/${hotelId}/amenities/${amenityId}`,
    );
  };

  const hotelFeaturedImagePath = (hotelId: number) =>
    `${ADMIN_HOTELS_PATH}/${hotelId}/featured-image`;

  const hotelIntroVideoPath = (hotelId: number) =>
    `${ADMIN_HOTELS_PATH}/${hotelId}/intro-video`;

  const hotelIntroVideoPosterPath = (hotelId: number) =>
    `${ADMIN_HOTELS_PATH}/${hotelId}/intro-video-poster`;

  const uploadFeaturedImage = (hotelId: number, file: File) => {
    const body = new FormData();
    body.append("file", file);
    return post<MediaMutationResponse>(hotelFeaturedImagePath(hotelId), body);
  };

  const deleteFeaturedImage = (hotelId: number) => {
    return del<MediaDeleteResponse>(hotelFeaturedImagePath(hotelId));
  };

  const uploadIntroVideo = (hotelId: number, file: File) => {
    const body = new FormData();
    body.append("file", file);
    return post<MediaMutationResponse>(hotelIntroVideoPath(hotelId), body);
  };

  const deleteIntroVideo = (hotelId: number) => {
    return del<MediaDeleteResponse>(hotelIntroVideoPath(hotelId));
  };

  const uploadIntroVideoPoster = (hotelId: number, file: File) => {
    const body = new FormData();
    body.append("file", file);
    return post<MediaMutationResponse>(hotelIntroVideoPosterPath(hotelId), body);
  };

  const deleteIntroVideoPoster = (hotelId: number) => {
    return del<MediaDeleteResponse>(hotelIntroVideoPosterPath(hotelId));
  };

  return {
    list,
    getAll,
    getById,
    show,
    create,
    update,
    attachAmenity,
    detachAmenity,
    uploadFeaturedImage,
    deleteFeaturedImage,
    uploadIntroVideo,
    deleteIntroVideo,
    uploadIntroVideoPoster,
    deleteIntroVideoPoster,
    error,
  };
};