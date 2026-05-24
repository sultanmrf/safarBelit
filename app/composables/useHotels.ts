// composables/useHotels.ts
import { useHotelsStore } from "~~/stores/hotels";
import { useHotelRepository } from "~~/repositories/hotel.repository";

export const useHotels = () => {
  const store = useHotelsStore();
  const repo = useHotelRepository();

  const fetchHotels = async () => {
    const data = await repo.getAll();
    if (data) store.setHotels(data);
  };

  const fetchHotelBySlug = async (slug: string) => {
    const data = await repo.getBySlug(slug);
    if (data) store.setSelected(data);
  };

  return {
    hotels: store.hotels,
    selectedHotel: store.selected,
    fetchHotels,
    fetchHotelBySlug,
  };
};
