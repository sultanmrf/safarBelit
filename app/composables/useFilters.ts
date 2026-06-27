import { reactive, computed } from "vue";
import { useHotelRepository } from "~~/repositories/hotel.repository";
import type { HotelFilters, HotelSortType } from "~~/types/filter";

type PriceRange = [number, number];

const DEFAULTS = {
  priceMin: 300000,
  priceMax: 10000000,
  sort: "default" as HotelSortType,
} as const;

export const useFilters = () => {
  const repo = useHotelRepository();

  const filters = reactive<HotelFilters>({
    search: "",
    sort: DEFAULTS.sort,
    starRating: [],
    types: [],
    price_min: DEFAULTS.priceMin,
    price_max: DEFAULTS.priceMax,
  });

  const priceRange = computed<PriceRange>({
    get: () => [
      filters.price_min ?? DEFAULTS.priceMin,
      filters.price_max ?? DEFAULTS.priceMax,
    ],
    set: ([min, max]) => {
      filters.price_min = min;
      filters.price_max = max;
    },
  });

  const toHotelFilters = computed<HotelFilters>(() => {
    const payload: HotelFilters = {};

    if (filters.search?.trim()) {
      payload.search = filters.search.trim();
    }

    if (filters.sort && filters.sort !== "default") {
      payload.sort = filters.sort;
    }

    if (filters.starRating?.length) {
      payload.starRating = [...filters.starRating];
    }

    if (filters.types?.length) {
      payload.types = [...filters.types];
    }

    if (filters.price_min !== DEFAULTS.priceMin) {
      payload.price_min = filters.price_min;
    }

    if (filters.price_max !== DEFAULTS.priceMax) {
      payload.price_max = filters.price_max;
    }

    return payload;
  });

  const applyFilters = async (citySlug?: string) => {
    return await repo.filter(toHotelFilters.value, citySlug);
  };

  const resetFilters = () => {
    filters.search = "";
    filters.starRating = [];
    filters.types = [];
    filters.sort = DEFAULTS.sort;
    filters.price_min = DEFAULTS.priceMin;
    filters.price_max = DEFAULTS.priceMax;
  };

  return {
    filters,
    priceRange,
    toHotelFilters,
    applyFilters,
    resetFilters,
  };
};
