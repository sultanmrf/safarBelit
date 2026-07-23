import type { Room } from "~~/types/room";

type MaybeRefRooms = Ref<Room[]> | Room[];

type RoomFilters = {
  guests: number;
};

export const useFilterRooms = (sourceRooms?: MaybeRefRooms) => {
  const rooms = ref<Room[]>([]);
  const filters = reactive<RoomFilters>({
    guests: 1,
  });

  const getRooms = () => {
    if (!sourceRooms) return rooms.value;

    return Array.isArray(sourceRooms) ? sourceRooms : sourceRooms.value;
  };

  const applyFilters = () => {
    const allRooms = getRooms();

    rooms.value = allRooms.filter((room) => room.bedCount === filters.guests);
  };

  const setRooms = (newRooms: Room[]) => {
    rooms.value = newRooms;
  };

  const setGuests = (guests: number) => {
    filters.guests = Math.max(1, guests);
  };

  const resetFilters = () => {
    filters.guests = 1;
  };

  function increaseGuests() {
    filters.guests++;
  }

  function decreaseGuests() {
    if (filters.guests > 1) {
      filters.guests--;
    }
  }

  return {
    rooms,
    filters,
    applyFilters,
    setRooms,
    setGuests,
    resetFilters,
    increaseGuests,
    decreaseGuests,
  };
};
