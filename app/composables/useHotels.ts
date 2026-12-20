import { useHotelsStore } from "~~/stores/hotels";
import { useHotelRepository } from "~~/repositories/hotel.repository";
import type { HotelFilters } from "~~/types/filter";
import type {
  HotelDetailResponse,
  HotelsListResponse,
} from "~~/types/hotel/public";
import {
  applyClientHotelFilters,
  mapHotelDetailToLegacy,
  mapHotelListItemToLegacy,
  readApiErrorMessage,
} from "~/utils/mappers/hotelLegacy.mapper";

export const useHotels = () => {
  const store = useHotelsStore();
  const repo = useHotelRepository();
  const loader = useDelayedLoader(100);

  const { hotels, selected, error } = storeToRefs(store);

  const fetchInitialHotels = async () => {
    store.error = null;

    const { data, error: fetchError } = await repo.getAll();

    if (fetchError.value) {
      store.setHotels([]);
      store.error =
        fetchError.value.message ?? "خطا در دریافت لیست هتل‌ها";
      return;
    }

    const response = data.value as HotelsListResponse | null;
    const items = response?.data ?? [];
    store.setHotels(items.map(mapHotelListItemToLegacy));
  };

  const filterHotels = async (filters: HotelFilters) => {
    store.error = null;

    try {
      const response = await loader.run(() => repo.filter(filters));
      const mapped = (response?.data ?? []).map(mapHotelListItemToLegacy);
      store.setHotels(applyClientHotelFilters(mapped, filters));
    } catch (err: unknown) {
      store.setHotels([]);
      store.error =
        err instanceof Error
          ? err.message
          : readApiErrorMessage(err) ?? "خطا در دریافت لیست هتل‌ها";
    }
  };

  const fetchHotelBySlug = async (slug: string) => {
    store.error = null;

    const { data, error: fetchError } = await repo.getBySlug(slug);

    if (fetchError.value) {
      store.setSelected(null);
      store.error =
        fetchError.value.message ?? "خطا در دریافت اطلاعات هتل";
      return;
    }

    const response = data.value as HotelDetailResponse | null;
    if (!response?.data) {
      store.setSelected(null);
      store.error = "هتل یافت نشد";
      return;
    }

    store.setSelected(mapHotelDetailToLegacy(response.data));
  };

  const clearSelectedHotel = () => {
    store.setSelected(null);
  };

  return {
    hotels,
    selectedHotel: selected,

    pending: loader.pending,
    error,

    fetchInitialHotels,
    filterHotels,

    fetchHotelBySlug,
    clearSelectedHotel,
  };
};