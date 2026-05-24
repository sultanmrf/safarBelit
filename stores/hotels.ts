// stores/hotels.ts
import { defineStore } from "pinia";
import type { Hotel } from "~~/types/hotel";

export const useHotelsStore = defineStore("hotels", () => {
  const hotels = ref<Hotel[]>([]);
  const selected = ref<Hotel | null>(null);

  const setHotels = (data: Hotel[]) => (hotels.value = data);
  const setSelected = (data: Hotel) => (selected.value = data);

  return { hotels, selected, setHotels, setSelected };
});
