import type {
  AdminRoomCreatePayload,
  AdminRoomDeleteResponse,
  AdminRoomMutationResponse,
  AdminRoomResponse,
  AdminRoomUpdatePayload,
  AdminRoomsListResponse,
  AdminRoomsQuery,
} from "~~/types/hotel/admin-room";
import type {
  MediaDeleteResponse,
  MediaMutationResponse,
} from "~~/types/media";

const hotelRoomsPath = (hotelId: number) => `/admin/hotels/${hotelId}/rooms`;

const hotelRoomPath = (hotelId: number, roomId: number) =>
  `${hotelRoomsPath(hotelId)}/${roomId}`;

const hotelRoomFeaturedImagePath = (hotelId: number, roomId: number) =>
  `${hotelRoomPath(hotelId, roomId)}/featured-image`;

export const useAdminHotelRoomsRepository = () => {
  const { get, post, put, patch, del, error } = useHttp();

  const list = (hotelId: number, query: AdminRoomsQuery = {}) =>
    get<AdminRoomsListResponse>(hotelRoomsPath(hotelId), {
      params: {
        page: query.page ?? 1,
        per_page: query.per_page ?? 20,
      },
      showLoading: false,
    });

  const show = (hotelId: number, roomId: number) =>
    get<AdminRoomResponse>(hotelRoomPath(hotelId, roomId), {
      showLoading: false,
    });

  const getById = (hotelId: number, roomId: number) =>
    useAPIFetch<AdminRoomResponse>(hotelRoomPath(hotelId, roomId), {
      key: `admin-hotel-${hotelId}-room-${roomId}`,
      showLoading: false,
    });

  const create = (hotelId: number, payload: AdminRoomCreatePayload) =>
    post<AdminRoomMutationResponse>(hotelRoomsPath(hotelId), payload);

  const update = (
    hotelId: number,
    roomId: number,
    payload: AdminRoomUpdatePayload,
  ) => put<AdminRoomMutationResponse>(hotelRoomPath(hotelId, roomId), payload);

  const patchRoom = (
    hotelId: number,
    roomId: number,
    payload: AdminRoomUpdatePayload,
  ) =>
    patch<AdminRoomMutationResponse>(hotelRoomPath(hotelId, roomId), payload);

  const destroy = (hotelId: number, roomId: number) =>
    del<AdminRoomDeleteResponse>(hotelRoomPath(hotelId, roomId));

  const uploadFeaturedImage = (hotelId: number, roomId: number, file: File) => {
    const body = new FormData();
    body.append("file", file);
    return post<MediaMutationResponse>(
      hotelRoomFeaturedImagePath(hotelId, roomId),
      body,
    );
  };

  const deleteFeaturedImage = (hotelId: number, roomId: number) =>
    del<MediaDeleteResponse>(hotelRoomFeaturedImagePath(hotelId, roomId));

  return {
    list,
    show,
    getById,
    create,
    update,
    patchRoom,
    destroy,
    uploadFeaturedImage,
    deleteFeaturedImage,
    error,
  };
};