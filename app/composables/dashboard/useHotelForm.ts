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

  watchEffect(() => {
    const { price, discountPrice } = formData.value.extra;
    if (price && discountPrice && price > 0) {
      const discountAmount = Math.abs(discountPrice - price);
      const percentage = (discountAmount / price) * 100;
      formData.value.extra.discountPercentage = Number(
        Math.abs(percentage).toFixed(0),
      );
    } else {
      formData.value.extra.discountPercentage = 0;
    }
  });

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
    snapshot.extra = { ...formData.value.extra };
    snapshot.amenities = [...formData.value.amenities];
    return snapshot;
  };

  return { formData, isSubmitting, buildPayload };
}