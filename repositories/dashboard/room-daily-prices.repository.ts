import type {
  DailyPriceRange,
  DailyPriceBulkRange,
  DailyPricePayload,
  DailyPriceResponse,
  DailyPricesResponse,
  DailyPriceDeleteResponse,
  DailyPricesBulkDeleteResponse,
} from "~~/types/hotel/admin-daily-price";

const dailyPricesPath = (hotelId: number, roomId: number, mealPlanId: number) =>
  `/admin/hotels/${hotelId}/rooms/${roomId}/meal-plans/${mealPlanId}/daily-prices`;

export const useRoomDailyPricesRepository = () => {
  const { get, patch, del, error } = useHttp();

  const list = (hotelId: number, roomId: number, mealPlanId: number, range: DailyPriceRange) =>
    get<DailyPricesResponse>(dailyPricesPath(hotelId, roomId, mealPlanId), {
      params: range,
      showLoading: false,
    });

  const update = (hotelId: number, roomId: number, mealPlanId: number, date: string, payload: DailyPricePayload) =>
    patch<DailyPriceResponse>(`${dailyPricesPath(hotelId, roomId, mealPlanId)}/${date}`, payload);

  const bulkUpdate = (hotelId: number, roomId: number, mealPlanId: number, payload: DailyPriceBulkRange & DailyPricePayload) =>
    patch<{ data: unknown; message: string }>(`${dailyPricesPath(hotelId, roomId, mealPlanId)}/bulk`, payload);

  const destroy = (hotelId: number, roomId: number, mealPlanId: number, date: string) =>
    del<DailyPriceDeleteResponse>(`${dailyPricesPath(hotelId, roomId, mealPlanId)}/${date}`);

  const bulkDestroy = (hotelId: number, roomId: number, mealPlanId: number, range: DailyPriceBulkRange) =>
    del<DailyPricesBulkDeleteResponse>(`${dailyPricesPath(hotelId, roomId, mealPlanId)}/bulk`, { body: range });

  return { list, update, bulkUpdate, destroy, bulkDestroy, error };
};
