import type { AdminHotel, AdminHotelFormData } from "~~/types/hotel/admin";
import { createDefaultAdminHotelForm } from "~/utils/dashboard/adminHotelFormDefaults";
import { mapAdminHotelToFormData } from "~/utils/mappers/adminHotelForm.mapper";
import { generateSlug } from "~/utils/hotel";

export function useHotelForm(
  adminHotelGetter: () => AdminHotel | null | undefined,
) {
  const formData = ref<AdminHotelFormData>(createDefaultAdminHotelForm());
  const isSubmitting = ref(false);

  watch(
    adminHotelGetter,
    (admin) => {
      formData.value = admin
        ? mapAdminHotelToFormData(admin)
        : createDefaultAdminHotelForm();
    },
    { immediate: true },
  );

  watch(
    () => formData.value.name,
    (name) => {
      if (name && !formData.value.slug) {
        formData.value.slug = generateSlug(name);
      }
    },
  );

  const buildPayload = (): AdminHotelFormData => {
    const snapshot = { ...formData.value };
    if (!snapshot.slug) {
      snapshot.slug = generateSlug(snapshot.name);
    }
    snapshot.amenities = [...formData.value.amenities];
    snapshot.amenityIds = [...formData.value.amenityIds];
    return snapshot;
  };

  return { formData, isSubmitting, buildPayload };
}
