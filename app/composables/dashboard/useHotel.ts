import type { CitiesListResponse } from "~~/types/cities";
import type {
  AdminHotel,
  AdminHotelsListResponse,
  HotelsAdminQuery,
} from "~~/types/hotel/admin";
import type { AdminHotelFormData } from "~~/types/hotel/admin";
import type { HotelTypesListResponse } from "~~/types/hotel_type";
import type { LegacyHotel } from "~~/types/legacy-hotel";
import { useAdminHotelsRepository } from "~~/repositories/dashboard/hotels.repository";
import { mapAdminHotelFormToHotelPayload } from "~/utils/mappers/adminHotelForm.mapper";
import {
  mapAdminHotelToLegacy,
  readApiErrorMessage,
} from "~/utils/mappers/hotelLegacy.mapper";

export const useHotel = () => {
  const repository = useAdminHotelsRepository();
  const { get, error: httpError } = useHttp();

  const query = reactive<HotelsAdminQuery>({
    page: 1,
    per_page: 100,
  });

  const hotels = useState<LegacyHotel[]>("admin-hotels-legacy", () => []);
  const selectedAdminHotel = useState<AdminHotel | null>(
    "admin-hotel-selected",
    () => null,
  );
  const meta = useState<AdminHotelsListResponse["meta"] | null>(
    "admin-hotels-meta",
    () => null,
  );
  const loading = useState("admin-hotels-loading", () => false);
  const isSubmitting = useState("admin-hotel-submitting", () => false);
  const deletingId = useState<number | null>("admin-hotel-deleting-id", () => null);
  const listError = useState<string | null>("admin-hotels-list-error", () => null);

  const mutationError = computed(() => {
    const source = repository.error.value ?? httpError.value;
    if (!source) {
      return null;
    }
    return readApiErrorMessage(source);
  });

  const selectedHotel = computed<LegacyHotel | null>(() => {
    if (!selectedAdminHotel.value) {
      return null;
    }
    return mapAdminHotelToLegacy(selectedAdminHotel.value);
  });

  const cityIdBySlug = ref<Record<string, number>>({});
  const hotelTypeIdBySlug = ref<Record<string, number>>({});

  const ensureCitySlugMap = async () => {
    if (Object.keys(cityIdBySlug.value).length > 0) {
      return;
    }

    const response = await get<CitiesListResponse>("/admin/cities", {
      params: { page: 1, per_page: 100 },
      showLoading: false,
    });

    const map: Record<string, number> = {};
    for (const city of response?.data ?? []) {
      map[city.slug] = city.id;
    }
    cityIdBySlug.value = map;
  };

  const ensureHotelTypeSlugMap = async () => {
    if (Object.keys(hotelTypeIdBySlug.value).length > 0) {
      return;
    }

    const response = await get<HotelTypesListResponse>("/hotel-types", {
      params: { page: 1, per_page: 100 },
      showLoading: false,
    });

    const map: Record<string, number> = {};
    for (const hotelType of response?.data ?? []) {
      map[hotelType.slug] = hotelType.id;
    }
    hotelTypeIdBySlug.value = map;
  };

  const resolveFormIds = async (
    form: AdminHotelFormData,
    admin?: AdminHotel | null,
  ): Promise<{ cityId: number | null; hotelTypeId: number | null }> => {
    let cityId = form.cityId ?? admin?.city_id ?? null;
    let hotelTypeId = form.hotelTypeId ?? admin?.hotel_type_id ?? null;

    if (!cityId && form.citySlug) {
      await ensureCitySlugMap();
      cityId = cityIdBySlug.value[form.citySlug] ?? null;
    }

    if (!hotelTypeId && form.hotelTypeSlug) {
      await ensureHotelTypeSlugMap();
      hotelTypeId = hotelTypeIdBySlug.value[form.hotelTypeSlug] ?? null;
    }

    return { cityId, hotelTypeId };
  };

  const fetchHotels = async (options: HotelsAdminQuery = {}) => {
    loading.value = true;
    listError.value = null;

    Object.assign(query, options);

    const response = await repository.list(query);

    if (!response) {
      hotels.value = [];
      listError.value =
        mutationError.value ?? "خطا در دریافت لیست هتل‌ها";
      loading.value = false;
      return;
    }

    hotels.value = response.data.map(mapAdminHotelToLegacy);
    meta.value = response.meta;
    loading.value = false;
  };

  const fetchHotelById = async (id: number): Promise<LegacyHotel | null> => {
    loading.value = true;
    listError.value = null;

    const response = await repository.show(id);

    if (!response?.data) {
      selectedAdminHotel.value = null;
      listError.value =
        mutationError.value ?? "خطا در دریافت اطلاعات هتل";
      loading.value = false;
      return null;
    }

    selectedAdminHotel.value = response.data;
    loading.value = false;
    return mapAdminHotelToLegacy(response.data);
  };

  const createHotel = async (form: AdminHotelFormData): Promise<boolean> => {
    isSubmitting.value = true;

    const { cityId, hotelTypeId } = await resolveFormIds(form);
    const payload = mapAdminHotelFormToHotelPayload({
      ...form,
      cityId,
      hotelTypeId,
    });

    if (!payload) {
      listError.value =
        "نام، اسلاگ یا شناسه شهر برای ثبت هتل کافی نیست";
      isSubmitting.value = false;
      return false;
    }

    const result = await repository.create(payload);
    isSubmitting.value = false;

    if (!result) {
      return false;
    }

    await fetchHotels();
    return true;
  };

  const updateHotel = async (
    id: number,
    form: AdminHotelFormData,
    admin?: AdminHotel | null,
  ): Promise<boolean> => {
    isSubmitting.value = true;

    const source = admin ?? selectedAdminHotel.value;
    const { cityId, hotelTypeId } = await resolveFormIds(form, source);

    const payload = mapAdminHotelFormToHotelPayload({
      ...form,
      cityId,
      hotelTypeId,
      streetId: form.streetId ?? source?.street_id ?? null,
      isHunt: form.isHunt ?? source?.is_hunt ?? false,
      isPublished: form.isPublished ?? source?.is_published ?? true,
    });

    if (!payload) {
      listError.value =
        "نام، اسلاگ یا شناسه شهر برای ویرایش هتل کافی نیست";
      isSubmitting.value = false;
      return false;
    }

    const result = await repository.update(id, payload);
    isSubmitting.value = false;

    if (!result) {
      return false;
    }

    if (selectedAdminHotel.value?.id === id) {
      selectedAdminHotel.value = result.data;
    }

    await fetchHotels();
    return true;
  };

  const deleteHotel = async (_id: number): Promise<boolean> => {
    listError.value =
      "حذف هتل در مستندات API v1 برای مسیر مدیریت هتل‌ها تعریف نشده است.";
    return false;
  };

  const clearSelectedHotel = () => {
    selectedAdminHotel.value = null;
  };

  return {
    hotels,
    selectedHotel,
    selectedAdminHotel,
    meta,
    query,
    loading,
    listError,
    mutationError,
    isSubmitting,
    deletingId,
    fetchHotels,
    fetchHotelById,
    createHotel,
    updateHotel,
    deleteHotel,
    clearSelectedHotel,
  };
};