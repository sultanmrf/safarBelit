import type { HotelType, HotelTypesListResponse } from "~~/types/hotel_type";
import { useHotelTypesRepository } from "~~/repositories/dashboard/hotel-types.repository";

export const useHotelTypes = () => {
  const { data } = useHotelTypesRepository().getAll();

  const hotelTypes = computed<HotelType[]>(() => {
    const response = data.value as unknown as HotelTypesListResponse | null;
    return response?.data ?? [];
  });

  return { hotelTypes };
};
