import type {
  AdminRoomMealPlan,
  RoomMealPlanCreatePayload,
  RoomMealPlanUpdatePayload,
} from "~~/types/hotel/admin-room";
import type { PaginationLinks, PaginationMeta } from "~~/types/common/pagination";
import { useRoomMealPlansRepository } from "~~/repositories/dashboard/room-meal-plans.repository";

function readAdminApiErrorMessage(error: unknown): string | null {
  if (!error) return null;
  if (typeof error === "string") return error;
  if (typeof error === "object") {
    const record = error as {
      message?: string;
      errors?: Record<string, string[]>;
    };
    if (record.message) return record.message;
    if (record.errors) {
      const firstKey = Object.keys(record.errors)[0];
      const firstMessage = firstKey
        ? record.errors[firstKey]?.[0]
        : undefined;
      if (firstMessage) return firstMessage;
    }
  }
  return "خطا در ارتباط با سرور";
}

export const useRoomMealPlans = (
  hotelId: MaybeRefOrGetter<number | undefined>,
  roomId: MaybeRefOrGetter<number | undefined>,
) => {
  const repository = useRoomMealPlansRepository();

  const mealPlans = ref<AdminRoomMealPlan[]>([]);
  const meta = ref<PaginationMeta | null>(null);
  const links = ref<PaginationLinks | null>(null);
  const loading = ref(false);
  const isSubmitting = ref(false);
  const deletingId = ref<number | null>(null);
  const listError = ref<string | null>(null);

  const mutationError = computed(() =>
    readAdminApiErrorMessage(repository.error.value),
  );

  const resolvedHotelId = computed(() => {
    const id = toValue(hotelId);
    return typeof id === "number" && id > 0 ? id : null;
  });

  const resolvedRoomId = computed(() => {
    const id = toValue(roomId);
    return typeof id === "number" && id > 0 ? id : null;
  });

  const fetchMealPlans = async () => {
    const hotel = resolvedHotelId.value;
    const room = resolvedRoomId.value;
    if (!hotel || !room) {
      mealPlans.value = [];
      meta.value = null;
      links.value = null;
      return;
    }

    loading.value = true;
    listError.value = null;

    const response = await repository.list(hotel, room);

    if (!response) {
      mealPlans.value = [];
      meta.value = null;
      links.value = null;
      listError.value =
        mutationError.value ?? "خطا در دریافت پلن‌های غذایی";
      loading.value = false;
      return;
    }

    mealPlans.value = response.data;
    meta.value = response.meta;
    links.value = response.links;
    loading.value = false;
  };

  const createMealPlan = async (
    payload: RoomMealPlanCreatePayload,
  ): Promise<AdminRoomMealPlan | null> => {
    const hotel = resolvedHotelId.value;
    const room = resolvedRoomId.value;
    if (!hotel || !room) return null;

    isSubmitting.value = true;
    const result = await repository.create(hotel, room, payload);
    isSubmitting.value = false;

    if (!result?.data) return null;

    await fetchMealPlans();
    return result.data;
  };

  const updateMealPlan = async (
    mealPlanId: number,
    payload: RoomMealPlanUpdatePayload,
  ): Promise<AdminRoomMealPlan | null> => {
    const hotel = resolvedHotelId.value;
    const room = resolvedRoomId.value;
    if (!hotel || !room) return null;

    isSubmitting.value = true;
    const result = await repository.update(hotel, room, mealPlanId, payload);
    isSubmitting.value = false;

    if (!result?.data) return null;

    await fetchMealPlans();
    return result.data;
  };

  const patchMealPlan = async (
    mealPlanId: number,
    payload: RoomMealPlanUpdatePayload,
  ): Promise<boolean> => {
    const hotel = resolvedHotelId.value;
    const room = resolvedRoomId.value;
    if (!hotel || !room) return false;

    isSubmitting.value = true;
    const result = await repository.patchMealPlan(
      hotel,
      room,
      mealPlanId,
      payload,
    );
    isSubmitting.value = false;

    if (!result?.data) return false;

    await fetchMealPlans();
    return true;
  };

  const deleteMealPlan = async (mealPlanId: number): Promise<boolean> => {
    const hotel = resolvedHotelId.value;
    const room = resolvedRoomId.value;
    if (!hotel || !room) return false;

    deletingId.value = mealPlanId;
    const result = await repository.destroy(hotel, room, mealPlanId);
    deletingId.value = null;

    if (!result) return false;

    await fetchMealPlans();
    return true;
  };

  watch(
    () => [resolvedHotelId.value, resolvedRoomId.value] as const,
    () => {
      fetchMealPlans();
    },
    { immediate: true },
  );

  return {
    mealPlans,
    meta,
    links,
    loading,
    listError,
    mutationError,
    isSubmitting,
    deletingId,
    fetchMealPlans,
    createMealPlan,
    updateMealPlan,
    patchMealPlan,
    deleteMealPlan,
  };
};