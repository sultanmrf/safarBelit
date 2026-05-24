import type { Hotel } from "~~/types/hotel";

export const useHotelRepository = () => {
  const api = useApi();

  const getAll = () => api.get<Hotel[]>("/hotels");
  const getBySlug = (slug: string) => api.get<Hotel>(`/hotels/${slug}`);

  return { getAll, getBySlug };
};
