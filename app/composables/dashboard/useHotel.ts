import type {
  AdminHotel,
  AdminHotelFormData,
  AdminHotelsListResponse,
  HotelsAdminQuery,
} from "~~/types/hotel/admin";
import { useAdminHotelsRepository } from "~~/repositories/dashboard/hotels.repository";
import { mapAdminHotelFormToHotelPayload } from "~/utils/mappers/adminHotelForm.mapper";

function readAdminApiErrorMessage(error: unknown): string | null {
  if (!error) {
    return null;
  }

  if (typeof error === "string") {
    return error;
  }

  if (typeof error === "object") {
    const record = error as {
      message?: string;
      errors?: Record<string, string[]>;
    };

    if (record.message) {
      return record.message;
    }

    if (record.errors) {
      const firstKey = Object.keys(record.errors)[0];
      const firstMessage = firstKey
        ? record.errors[firstKey]?.[0]
        : undefined;
      if (firstMessage) {
        return firstMessage;
      }
    }
  }

  return "خطا در ارتباط با سرور";
}

export const useHotel = () => {
  const repository = useAdminHotelsRepository();

  const query = reactive<HotelsAdminQuery>({
    page: 1,
    per_page: 100,
  });

  const hotels = useState<AdminHotel[]>("admin-hotels", () => []);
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
  const listError = useState<string | null>("admin-hotels-list-error", () => null);

  const mutationError = computed(() => readAdminApiErrorMessage(repository.error.value));

  const fetchHotels = async (options: HotelsAdminQuery = {}) => {
    loading.value = true;
    listError.value = null;

    Object.assign(query, options);

    const response = await repository.list(query);

    if (!response) {
      hotels.value = [];
      listError.value = mutationError.value ?? "خطا در دریافت لیست هتل‌ها";
      loading.value = false;
      return;
    }

    hotels.value = response.data;
    meta.value = response.meta;
    loading.value = false;
  };

  const fetchHotelById = async (id: number): Promise<AdminHotel | null> => {
    loading.value = true;
    listError.value = null;

    const response = await repository.show(id);

    if (!response?.data) {
      selectedAdminHotel.value = null;
      listError.value = mutationError.value ?? "خطا در دریافت اطلاعات هتل";
      loading.value = false;
      return null;
    }

    selectedAdminHotel.value = response.data;
    loading.value = false;
    return response.data;
  };

  const createHotel = async (form: AdminHotelFormData): Promise<boolean> => {
    isSubmitting.value = true;

    const payload = mapAdminHotelFormToHotelPayload(form);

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
    const payload = mapAdminHotelFormToHotelPayload({
      ...form,
      streetId: form.streetId ?? source?.street_id ?? source?.street?.id ?? undefined,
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

  const clearSelectedHotel = () => {
    selectedAdminHotel.value = null;
  };

  return {
    hotels,
    selectedAdminHotel,
    meta,
    query,
    loading,
    listError,
    mutationError,
    isSubmitting,
    fetchHotels,
    fetchHotelById,
    createHotel,
    updateHotel,
    clearSelectedHotel,
  };
};
