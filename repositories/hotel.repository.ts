import type { Hotel } from "~~/types/hotel";
import type { HotelFilters } from "~~/types/filter";

export const useHotelRepository = () => {
  const { get } = useHttp();

  const getAll = () => {
    return useAPIFetch<Hotel[]>("/hotels", {
      key: "hotels",
      showLoading: false,
    });
  };

  const getBySlug = (slug: string) => {
    return useAPIFetch<Hotel>(`/hotels/${slug}`, {
      key: `hotel-${slug}`,
      showLoading: false,
    });
  };

  const filter = (query: HotelFilters = {}) => {
    return get<Hotel[]>("/hotels", {
      params: query,
      showLoading: false,
    });
  };

  return {
    getAll,
    getBySlug,
    filter,
  };
};
