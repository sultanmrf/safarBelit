import type { HotelTypesListResponse } from "~~/types/hotel_type";

export const useHotelTypesRepository = () => {
  const config = useRuntimeConfig();
  const baseUrl = `${config.public.apiBase}/hotel-types`;

  const getAll = () => {
    return useAPIFetch<HotelTypesListResponse>(baseUrl, {
      key: "hotel-types",
      query: computed(() => ({ page: 1, per_page: 100 })),
      showLoading: false,
    });
  };

  return { getAll };
};
