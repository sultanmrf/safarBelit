import type {
  HotelType,
  HotelTypesPublicListResponse,
} from "~~/types/hotel_type";
import { useHotelTypesRepository } from "~~/repositories/dashboard/hotel-types.repository";

/** نوع‌های فعال برای Select فرم هتل (API عمومی) */
export const useActiveHotelTypes = () => {
  const { data, pending, error, refresh } =
    useHotelTypesRepository().getPublicAll({
      per_page: 100,
    });

  const hotelTypes = computed<HotelType[]>(() => {
    const response = data.value as unknown as HotelTypesPublicListResponse | null;
    return response?.data ?? [];
  });

  return {
    hotelTypes,
    loading: pending,
    error,
    refresh,
  };
};