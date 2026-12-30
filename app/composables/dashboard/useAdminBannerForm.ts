import type { AdminBanner, AdminBannerPayload } from "~~/types/banner";
import type { MediaResource } from "~~/types/media";
import { useAdminBannersRepository } from "~~/repositories/dashboard/banners.repository";
import { readAdminApiErrorMessage } from "~/composables/dashboard/useAdminBanners";

export const useAdminBannerForm = () => {
  const repository = useAdminBannersRepository();

  const mutationError = computed(() => readAdminApiErrorMessage(repository.error.value));
  const isSubmitting = ref(false);
  const isUploadingImage = ref(false);

  const busy = computed(() => isSubmitting.value || isUploadingImage.value);

  const saveBanner = async (id: number | null, payload: AdminBannerPayload): Promise<AdminBanner | null> => {
    if (busy.value) return null;
    isSubmitting.value = true;
    try {
      const result = id === null
        ? await repository.create(payload)
        : await repository.update(id, payload);
      return result?.data ?? null;
    } finally {
      isSubmitting.value = false;
    }
  };

  const uploadImage = async (id: number, file: File): Promise<MediaResource | null> => {
    if (busy.value) return null;
    isUploadingImage.value = true;
    try {
      const result = await repository.uploadImage(id, file);
      return result?.data ?? null;
    } finally {
      isUploadingImage.value = false;
    }
  };

  const removeImage = async (id: number): Promise<boolean> => {
    if (busy.value) return false;
    isUploadingImage.value = true;
    try {
      const result = await repository.deleteImage(id);
      return !!result;
    } finally {
      isUploadingImage.value = false;
    }
  };

  return {
    mutationError, isSubmitting, isUploadingImage, busy,
    saveBanner, uploadImage, removeImage,
  };
};
