import { useHotelRoomsRepository } from "~~/repositories/hotelRooms.repository";
import { useDelayedLoader } from "~/composables/useDelayedLoader";
import type { Room } from "~~/types/room";

export const useHotelRooms = () => {
  const repo = useHotelRoomsRepository();
  const loader = useDelayedLoader(100);

  const rooms = ref<Room[]>([]);
  const error = ref<string | null>(null);

  const fetchRoomsBySlug = async (slug: string) => {
    error.value = null;

    const { data, error: fetchError } = await repo.getBySlug(slug);

    if (fetchError.value) {
      rooms.value = [];
      error.value = fetchError.value.message ?? "خطا در دریافت اتاق‌ها";

      return;
    }

    rooms.value = data.value ?? [];
    
  };

  return {
    rooms,
    pending: loader.pending,
    error,
    fetchRoomsBySlug,
  };
};
