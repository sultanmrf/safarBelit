import type { Hotel } from "~~/types/hotel";
import { createDefaultHotel } from "~/utils/dashboard/hotelOptions";
import { generateSlug } from "~/utils/hotel";

export function useHotelForm(hotelGetter: () => Hotel | null | undefined) {
  const formData = ref<Hotel>(createDefaultHotel());
  const isSubmitting = ref(false);

  watch(
    hotelGetter,
    (hotel) => {
      formData.value = hotel
        ? { ...createDefaultHotel(), ...hotel }
        : createDefaultHotel();
    },
    { immediate: true },
  );

  watchEffect(() => {
    const { price, discountPrice } = formData.value;
    if (price && discountPrice && price > 0) {
      const discountAmount = Math.abs(discountPrice - price);
      const percentage = (discountAmount / price) * 100;
      formData.value.discountPercentage = Number(
        Math.abs(percentage).toFixed(0),
      );
    } else {
      formData.value.discountPercentage = 0;
    }
  });

  watch(
    () => formData.value.title,
    (title) => {
      if (title && !formData.value.slug) {
        formData.value.slug = generateSlug(title);
      }
    },
  );

  const buildPayload = (): Hotel => {
    if (!formData.value.slug) {
      formData.value.slug = generateSlug(formData.value.title);
    }
    return { ...formData.value };
  };

  return { formData, isSubmitting, buildPayload };
}
