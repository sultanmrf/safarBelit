import type { Room } from "~~/types/room";

export const useHotelRoomsRepository = () => {
  const api = useApi();

  const getBySlug = (slug: string) =>
    api.get<Room[]>(`/hotels/${slug}/rooms`, { showLoading: false });

  return { getBySlug };
};
