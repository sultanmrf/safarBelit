import type { MediaResource } from "~~/types/media";
import { useAdminHotelsRepository } from "~~/repositories/dashboard/hotels.repository";

function readMutationMessage(error: unknown): string {
  if (!error) {
    return "خطا در عملیات رسانه";
  }
  if (typeof error === "string") {
    return error;
  }
  if (typeof error === "object" && error !== null && "message" in error) {
    return String((error as { message: string }).message);
  }
  return "خطا در عملیات رسانه";
}

export const useHotelPresentationMedia = () => {
  const repository = useAdminHotelsRepository();
  const isUploadingImage = ref(false);
  const isUploadingVideo = ref(false);
  const isUploadingVideoPoster = ref(false);

  const mutationError = computed(() =>
    readMutationMessage(repository.error.value),
  );

  const uploadFeaturedImage = async (
    hotelId: number,
    file: File,
  ): Promise<MediaResource | null> => {
    isUploadingImage.value = true;
    const result = await repository.uploadFeaturedImage(hotelId, file);
    isUploadingImage.value = false;
    return result?.data ?? null;
  };

  const removeFeaturedImage = async (hotelId: number): Promise<boolean> => {
    isUploadingImage.value = true;
    const result = await repository.deleteFeaturedImage(hotelId);
    isUploadingImage.value = false;
    return !!result;
  };

  const uploadIntroVideo = async (
    hotelId: number,
    file: File,
  ): Promise<MediaResource | null> => {
    isUploadingVideo.value = true;
    const result = await repository.uploadIntroVideo(hotelId, file);
    isUploadingVideo.value = false;
    return result?.data ?? null;
  };

  const removeIntroVideo = async (hotelId: number): Promise<boolean> => {
    isUploadingVideo.value = true;
    const result = await repository.deleteIntroVideo(hotelId);
    isUploadingVideo.value = false;
    return !!result;
  };

  const uploadIntroVideoPoster = async (
    hotelId: number,
    file: File,
  ): Promise<MediaResource | null> => {
    isUploadingVideoPoster.value = true;
    const result = await repository.uploadIntroVideoPoster(hotelId, file);
    isUploadingVideoPoster.value = false;
    return result?.data ?? null;
  };

  const removeIntroVideoPoster = async (hotelId: number): Promise<boolean> => {
    isUploadingVideoPoster.value = true;
    const result = await repository.deleteIntroVideoPoster(hotelId);
    isUploadingVideoPoster.value = false;
    return !!result;
  };

  return {
    isUploadingImage,
    isUploadingVideo,
    isUploadingVideoPoster,
    mutationError,
    uploadFeaturedImage,
    removeFeaturedImage,
    uploadIntroVideo,
    removeIntroVideo,
    uploadIntroVideoPoster,
    removeIntroVideoPoster,
  };
};