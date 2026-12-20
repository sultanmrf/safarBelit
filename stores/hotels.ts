import { defineStore } from "pinia";
import type { LegacyHotel } from "~~/types/legacy-hotel";

export const useHotelsStore = defineStore("hotels", () => {
  const hotels = ref<LegacyHotel[]>([]);
  const selected = ref<LegacyHotel | null>(null);
  const pending = ref(false);
  const error = ref<string | null>(null);

  const setHotels = (data: LegacyHotel[]) => (hotels.value = data);
  const setSelected = (data: LegacyHotel | null) => (selected.value = data);

  return {
    hotels,
    selected,
    pending,
    error,
    setHotels,
    setSelected,
  };
});
