import type {
  AdminRoom,
  AdminRoomCreatePayload,
  AdminRoomUpdatePayload,
  AdminRoomsQuery,
} from "~~/types/hotel/admin-room";
import type { MediaResource } from "~~/types/media";
import type { PaginationLinks, PaginationMeta } from "~~/types/common/pagination";
import { useAdminHotelRoomsRepository } from "~~/repositories/dashboard/hotel-rooms.repository";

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

export const useHotelRooms = (hotelId: MaybeRefOrGetter<number | undefined>) => {
  const repository = useAdminHotelRoomsRepository();

  const query = reactive<AdminRoomsQuery>({
    page: 1,
    per_page: 20,
  });

  const rooms = ref<AdminRoom[]>([]);
  const selectedRoom = ref<AdminRoom | null>(null);
  const meta = ref<PaginationMeta | null>(null);
  const links = ref<PaginationLinks | null>(null);
  const loading = ref(false);
  const isSubmitting = ref(false);
  const isUploadingImage = ref(false);
  const deletingId = ref<number | null>(null);
  const listError = ref<string | null>(null);

  const mutationError = computed(() =>
    readAdminApiErrorMessage(repository.error.value),
  );

  const resolvedHotelId = computed(() => {
    const id = toValue(hotelId);
    return typeof id === "number" && id > 0 ? id : null;
  });

  const fetchRooms = async () => {
    const id = resolvedHotelId.value;
    if (!id) {
      rooms.value = [];
      meta.value = null;
      links.value = null;
      return;
    }

    loading.value = true;
    listError.value = null;

    const response = await repository.list(id, query);

    if (!response) {
      rooms.value = [];
      meta.value = null;
      links.value = null;
      listError.value = mutationError.value ?? "خطا در دریافت لیست اتاق‌ها";
      loading.value = false;
      return;
    }

    rooms.value = response.data;
    meta.value = response.meta;
    links.value = response.links;
    loading.value = false;
  };

  const fetchRoomById = async (roomId: number): Promise<AdminRoom | null> => {
    const id = resolvedHotelId.value;
    if (!id) return null;

    loading.value = true;
    listError.value = null;

    const response = await repository.show(id, roomId);

    if (!response?.data) {
      selectedRoom.value = null;
      listError.value = mutationError.value ?? "خطا در دریافت اطلاعات اتاق";
      loading.value = false;
      return null;
    }

    selectedRoom.value = response.data;
    loading.value = false;
    return response.data;
  };

  const createRoom = async (
    payload: AdminRoomCreatePayload,
  ): Promise<AdminRoom | null> => {
    const id = resolvedHotelId.value;
    if (!id) return null;

    isSubmitting.value = true;
    const result = await repository.create(id, payload);
    isSubmitting.value = false;

    if (!result?.data) return null;

    await fetchRooms();
    return result.data;
  };

  const updateRoom = async (
    roomId: number,
    payload: AdminRoomUpdatePayload,
  ): Promise<AdminRoom | null> => {
    const id = resolvedHotelId.value;
    if (!id) return null;

    isSubmitting.value = true;
    const result = await repository.update(id, roomId, payload);
    isSubmitting.value = false;

    if (!result?.data) return null;

    if (selectedRoom.value?.id === roomId) {
      selectedRoom.value = result.data;
    }

    await fetchRooms();
    return result.data;
  };

  const patchRoom = async (
    roomId: number,
    payload: AdminRoomUpdatePayload,
  ): Promise<boolean> => {
    const id = resolvedHotelId.value;
    if (!id) return false;

    isSubmitting.value = true;
    const result = await repository.patchRoom(id, roomId, payload);
    isSubmitting.value = false;

    if (!result?.data) return false;

    if (selectedRoom.value?.id === roomId) {
      selectedRoom.value = result.data;
    }

    await fetchRooms();
    return true;
  };

  const deleteRoom = async (roomId: number): Promise<boolean> => {
    const id = resolvedHotelId.value;
    if (!id) return false;

    deletingId.value = roomId;
    const result = await repository.destroy(id, roomId);
    deletingId.value = null;

    if (!result) return false;

    if (selectedRoom.value?.id === roomId) {
      selectedRoom.value = null;
    }

    await fetchRooms();
    return true;
  };

  const uploadRoomFeaturedImage = async (
    roomId: number,
    file: File,
  ): Promise<MediaResource | null> => {
    const id = resolvedHotelId.value;
    if (!id) return null;

    isUploadingImage.value = true;
    const result = await repository.uploadFeaturedImage(id, roomId, file);
    isUploadingImage.value = false;

    if (!result?.data) return null;

    return result.data;
  };

  const removeRoomFeaturedImage = async (roomId: number): Promise<boolean> => {
    const id = resolvedHotelId.value;
    if (!id) return false;

    isUploadingImage.value = true;
    const result = await repository.deleteFeaturedImage(id, roomId);
    isUploadingImage.value = false;

    return !!result;
  };

  const goToPage = (page: number) => {
    if (!meta.value) return;
    if (page < 1 || page > meta.value.last_page) return;
    if (page === meta.value.current_page) return;
    query.page = page;
  };

  watch(
    () => [resolvedHotelId.value, query.page] as const,
    () => {
      fetchRooms();
    },
    { immediate: true },
  );

  return {
    rooms,
    selectedRoom,
    meta,
    links,
    query,
    loading,
    listError,
    mutationError,
    isSubmitting,
    isUploadingImage,
    deletingId,
    fetchRooms,
    fetchRoomById,
    createRoom,
    updateRoom,
    patchRoom,
    deleteRoom,
    uploadRoomFeaturedImage,
    removeRoomFeaturedImage,
    goToPage,
  };
};