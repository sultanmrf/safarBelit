import { defineStore } from "pinia";
import type { Hotel } from "~~/types/hotel";

export const useHotelsStore = defineStore("hotels", () => {
  const hotels = ref<Hotel[]>([]);
  const selected = ref<Hotel | null>(null);
  const pending = ref(false);
  const error = ref<string | null>(null);

  const setHotels = (data: Hotel[]) => (hotels.value = data);
  const setSelected = (data: Hotel | null) => (selected.value = data);

  return {
    hotels,
    selected,
    pending,
    error,
    setHotels,
    setSelected,
  };
});
