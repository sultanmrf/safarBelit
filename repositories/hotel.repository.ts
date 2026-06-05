import type { Hotel } from "~~/types/hotel";
import type { HotelFilters } from "~~/types/filter";

export const useHotelRepository = () => {
  const api = useApi();

  const getAll = () => api.get<Hotel[]>("/hotels", { showLoading: false});

  const getBySlug = (slug: string) => api.get<Hotel>(`/hotels/${slug}`, {showLoading: false});

  const filter = (query: HotelFilters = {}) => {
    debugger;
    return api.get<Hotel[]>("/hotels", { params: query , showLoading: false});
  };

  return { getAll, getBySlug, filter };
};
