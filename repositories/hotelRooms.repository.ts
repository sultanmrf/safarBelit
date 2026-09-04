import type { Room } from "~~/types/room";

export const useHotelRoomsRepository = () => {

  const getBySlug = (slug: string) => {
    return useAPIFetch<Room[]>(`/hotels/${slug}/rooms`, {
      showLoading: false,
    });
  };

  return { getBySlug };
};
