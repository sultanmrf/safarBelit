import { useAdminHotelsRepository } from "~~/repositories/dashboard/hotels.repository";

function readMutationMessage(error: unknown): string {
  if (!error) {
    return "خطا در ذخیره امکانات";
  }
  if (typeof error === "string") {
    return error;
  }
  if (typeof error === "object" && error !== null && "message" in error) {
    return String((error as { message: string }).message);
  }
  return "خطا در ذخیره امکانات";
}

export const useHotelAmenityAttachment = () => {
  const repository = useAdminHotelsRepository();
  const isSubmitting = ref(false);

  const mutationError = computed(() =>
    readMutationMessage(repository.error.value),
  );

  const syncAmenities = async (
    hotelId: number,
    previousIds: number[],
    nextIds: number[],
  ): Promise<boolean> => {
    const previous = new Set(previousIds);
    const next = new Set(nextIds);
    const toAttach = nextIds.filter((id) => !previous.has(id));
    const toDetach = previousIds.filter((id) => !next.has(id));

    isSubmitting.value = true;

    for (const amenityId of toAttach) {
      const result = await repository.attachAmenity(hotelId, amenityId);
      if (!result) {
        isSubmitting.value = false;
        return false;
      }
    }

    for (const amenityId of toDetach) {
      const result = await repository.detachAmenity(hotelId, amenityId);
      if (!result) {
        isSubmitting.value = false;
        return false;
      }
    }

    isSubmitting.value = false;
    return true;
  };

  const detachAmenity = async (
    hotelId: number,
    amenityId: number,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.detachAmenity(hotelId, amenityId);
    isSubmitting.value = false;
    return !!result;
  };

  return {
    isSubmitting,
    mutationError,
    syncAmenities,
    detachAmenity,
  };
};