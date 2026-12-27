import type {
  AdminRoomMealPlanDeleteResponse,
  AdminRoomMealPlanMutationResponse,
  AdminRoomMealPlanResponse,
  AdminRoomMealPlansListResponse,
  AdminRoomsQuery,
  RoomMealPlanCreatePayload,
  RoomMealPlanUpdatePayload,
} from "~~/types/hotel/admin-room";

const mealPlansPath = (hotelId: number, roomId: number) =>
  `/admin/hotels/${hotelId}/rooms/${roomId}/meal-plans`;

const mealPlanPath = (hotelId: number, roomId: number, mealPlanId: number) =>
  `${mealPlansPath(hotelId, roomId)}/${mealPlanId}`;

export const useRoomMealPlansRepository = () => {
  const { get, post, put, patch, del, error } = useHttp();

  const list = (
    hotelId: number,
    roomId: number,
    query: AdminRoomsQuery = {},
  ) =>
    get<AdminRoomMealPlansListResponse>(mealPlansPath(hotelId, roomId), {
      params: {
        page: query.page ?? 1,
        per_page: query.per_page ?? 20,
      },
      showLoading: false,
    });

  const show = (hotelId: number, roomId: number, mealPlanId: number) =>
    get<AdminRoomMealPlanResponse>(mealPlanPath(hotelId, roomId, mealPlanId), {
      showLoading: false,
    });

  const create = (
    hotelId: number,
    roomId: number,
    payload: RoomMealPlanCreatePayload,
  ) =>
    post<AdminRoomMealPlanMutationResponse>(
      mealPlansPath(hotelId, roomId),
      payload,
    );

  const update = (
    hotelId: number,
    roomId: number,
    mealPlanId: number,
    payload: RoomMealPlanUpdatePayload,
  ) =>
    put<AdminRoomMealPlanMutationResponse>(
      mealPlanPath(hotelId, roomId, mealPlanId),
      payload,
    );

  const patchMealPlan = (
    hotelId: number,
    roomId: number,
    mealPlanId: number,
    payload: RoomMealPlanUpdatePayload,
  ) =>
    patch<AdminRoomMealPlanMutationResponse>(
      mealPlanPath(hotelId, roomId, mealPlanId),
      payload,
    );

  const destroy = (hotelId: number, roomId: number, mealPlanId: number) =>
    del<AdminRoomMealPlanDeleteResponse>(
      mealPlanPath(hotelId, roomId, mealPlanId),
    );

  return {
    list,
    show,
    create,
    update,
    patchMealPlan,
    destroy,
    error,
  };
};