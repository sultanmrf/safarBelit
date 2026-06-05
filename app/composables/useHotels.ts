import { storeToRefs } from "pinia";
import { useHotelsStore } from "~~/stores/hotels";
import { useHotelRepository } from "~~/repositories/hotel.repository";
import type { HotelFilters } from "~~/types/filter";

export const useHotels = () => {
  const store = useHotelsStore();
  const repo = useHotelRepository();
  const loader = useDelayedLoader(100);

  const { hotels, selected, error } = storeToRefs(store);

  const fetchHotels = async (filters: HotelFilters = {}) => {
    store.error = null;

    try {
      const data = await loader.run(() =>
        Object.keys(filters).length ? repo.filter(filters) : repo.getAll(),
      );

      if (data) {
        store.setHotels(data);
      }
    } catch (err: any) {
      store.setHotels([]);
      store.error = err?.message ?? "خطا در دریافت لیست هتل‌ها";
    }
  };

  const fetchHotelBySlug = async (slug: string) => {
    store.error = null;

    try {
      const data = await loader.run(() => repo.getBySlug(slug));

      if (data) {
        store.setSelected(data);
      }
    } catch (err: any) {
      store.setSelected(null);
      store.error = err?.message ?? "خطا در دریافت اطلاعات هتل";
    }
  };

  const clearSelectedHotel = () => {
    store.setSelected(null);
  };

  return {
    hotels,
    selectedHotel: selected,
    pending: loader.pending,
    error,
    fetchHotels,
    fetchHotelBySlug,
    clearSelectedHotel,
  };
};
