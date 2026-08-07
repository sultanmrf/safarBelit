import { ref, reactive, computed, toValue, type Ref } from "vue";
import type { Room } from "~~/types/room";

type MaybeRefRooms = Ref<Room[]> | Room[];

type RoomFilters = {
  guests: number;
};

export const useFilterRooms = (sourceRooms: MaybeRefRooms) => {
  const filters = reactive<RoomFilters>({
    guests: 1,
  });

  const appliedFilters = reactive<RoomFilters>({
    guests: 1,
  });

  const filteredRooms = computed(() => {
    const rawRooms = toValue(sourceRooms) || [];
    if (appliedFilters.guests <= 1) {
      return rawRooms;
    }
    return rawRooms.filter((room) => room.bedCount === appliedFilters.guests);
  });

  const applyFilters = () => {
    appliedFilters.guests = filters.guests;
  };

  const setGuests = (guests: number) => {
    filters.guests = Math.max(1, guests);
  };

  const resetFilters = () => {
    filters.guests = 1;
    appliedFilters.guests = 1;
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
    filters,
    filteredRooms,
    applyFilters,
    setGuests,
    resetFilters,
    increaseGuests,
    decreaseGuests,
  };
};
