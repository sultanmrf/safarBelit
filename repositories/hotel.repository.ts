import type { Hotel } from "~~/types/hotel";
import type { HotelFilters } from "~~/types/filter";

export const useHotelRepository = () => {
  const api = useApi();

  const getAll = () => api.get<Hotel[]>("/hotels");
  const getBySlug = (slug: string) => api.get<Hotel>(`/hotels/${slug}`);

  const filter = (query: HotelFilters = {}, citySlug?: string) => {
    const path = citySlug ? `/hotels/${citySlug}` : "/hotels";
    return api.get<Hotel[]>(path, { params: query });
  };

  return { getAll, getBySlug, filter };
};
