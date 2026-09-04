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

    if (Object.keys(filters).length) {
      try {
        const data = await loader.run(() => repo.filter(filters));

        store.setHotels(data ?? []);
      } catch (err: any) {
        store.setHotels([]);
        store.error = err?.message ?? "خطا در دریافت لیست هتل‌ها";
      }

      return;
    }

    const { data, error: fetchError } = await repo.getAll();

    if (fetchError.value) {
      store.setHotels([]);
      store.error =
        fetchError.value.message ?? "خطا در دریافت لیست هتل‌ها";

      return;
    }

    store.setHotels(data.value ?? []);
  };

  const fetchHotelBySlug = async (slug: string) => {
    store.error = null;

    const {
      data,
      error: fetchError,
    } = await repo.getBySlug(slug);

    if (fetchError.value) {
      store.setSelected(null);
      store.error =
        fetchError.value.message ?? "خطا در دریافت اطلاعات هتل";

      return;
    }

    store.setSelected(data.value ?? null);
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
