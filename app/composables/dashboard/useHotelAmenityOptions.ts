import type { Amenities, AmenitiesListResponse } from "~~/types/amenities";
import { useAmentiesRepository } from "~~/repositories/dashboard/amenties.repository";

export const useHotelAmenityOptions = () => {
  const { data } = useAmentiesRepository().getAll({
    page: 1,
    per_page: 100,
  });

  const amenities = computed<Amenities[]>(() => {
    const response = data.value as unknown as AmenitiesListResponse | null;
    return response?.data ?? [];
  });

  return { amenities };
};
