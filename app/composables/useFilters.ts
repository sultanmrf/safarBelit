import { reactive } from "vue";
import { useHotelRepository } from "~~/repositories/hotel.repository";
import type { HotelFilters } from "~~/types/filter";

export const useFilters = () => {
  const repo = useHotelRepository();

  const filters = reactive<HotelFilters>({
    search: "",
    sort: "default",
    starRating: [],
    price_min: 30000,
    price_max: 5000000,
  });

  const applyFilters = async (citySlug?: string) => {
    return await repo.filter(filters, citySlug);
  };

  const resetFilters = () => {
    filters.search = "";
    filters.starRating = [];
    filters.price_min = 30000;
    filters.price_max = 5000000;
    filters.sort = "default";
  };

  return {
    filters,
    applyFilters,
    resetFilters,
  };
};
