import type {
  AdminBanner,
  AdminBannerPayload,
  AdminBannersListResponse,
  AdminBannersQuery,
} from "~~/types/banner";
import type { MediaResource } from "~~/types/media";
import { useAdminBannersRepository } from "~~/repositories/dashboard/banners.repository";

function readAdminApiErrorMessage(error: unknown): string | null {
  if (!error) return null;
  if (typeof error === "string") return error;
  if (typeof error === "object") {
    const record = error as {
      data?: { message?: string; errors?: Record<string, string[]> };
      message?: string;
      errors?: Record<string, string[]>;
    };
    const source = record.data ?? record;
    const firstKey = Object.keys(source.errors ?? {})[0];
    const firstMessage = firstKey ? source.errors?.[firstKey]?.[0] : undefined;
    if (firstMessage) return firstMessage;
    if (source.message) return source.message;
  }
  return "خطا در ارتباط با سرور";
}

export const useAdminBanners = () => {
  const repository = useAdminBannersRepository();
  const query = reactive<AdminBannersQuery>({ page: 1, per_page: 20 });
  const { data, pending: loading, error: fetchError, refresh } = repository.getAll(query);

  const response = computed(() => data.value as unknown as AdminBannersListResponse | null);
  const banners = computed<AdminBanner[]>(() => response.value?.data ?? []);
  const meta = computed(() => response.value?.meta ?? null);
  const listError = computed(() => readAdminApiErrorMessage(fetchError.value));
  const mutationError = computed(() => readAdminApiErrorMessage(repository.error.value));

  const isSubmitting = ref(false);
  const isUploadingImage = ref(false);
  const deletingId = ref<number | null>(null);
  const loadingId = ref<number | null>(null);
  const togglingId = ref<number | null>(null);

  const busy = computed(() =>
    isSubmitting.value || isUploadingImage.value || deletingId.value !== null ||
    loadingId.value !== null || togglingId.value !== null,
  );

  const fetchBannerById = async (id: number): Promise<AdminBanner | null> => {
    if (busy.value) return null;
    loadingId.value = id;
    try {
      const result = await repository.show(id);
      return result?.data ?? null;
    } finally {
      loadingId.value = null;
    }
  };

  const saveBanner = async (id: number | null, payload: AdminBannerPayload): Promise<AdminBanner | null> => {
    if (busy.value) return null;
    isSubmitting.value = true;
    try {
      const result = id === null
        ? await repository.create(payload)
        : await repository.update(id, payload);
      if (!result?.data) return null;
      await refresh();
      return result.data;
    } finally {
      isSubmitting.value = false;
    }
  };

  const toggleBanner = async (banner: AdminBanner): Promise<boolean> => {
    if (busy.value) return false;
    togglingId.value = banner.id;
    try {
      const result = await repository.patchBanner(banner.id, { is_active: !banner.is_active });
      if (!result) return false;
      await refresh();
      return true;
    } finally {
      togglingId.value = null;
    }
  };

  const deleteBanner = async (id: number): Promise<boolean> => {
    if (busy.value) return false;
    deletingId.value = id;
    try {
      const result = await repository.destroy(id);
      if (!result) return false;
      if (banners.value.length === 1 && query.page > 1) {
        query.page--;
      } else {
        await refresh();
      }
      return true;
    } finally {
      deletingId.value = null;
    }
  };

  const uploadImage = async (id: number, file: File): Promise<MediaResource | null> => {
    if (busy.value) return null;
    isUploadingImage.value = true;
    try {
      const result = await repository.uploadImage(id, file);
      if (!result?.data) return null;
      await refresh();
      return result.data;
    } finally {
      isUploadingImage.value = false;
    }
  };

  const removeImage = async (id: number): Promise<boolean> => {
    if (busy.value) return false;
    isUploadingImage.value = true;
    try {
      const result = await repository.deleteImage(id);
      if (!result) return false;
      await refresh();
      return true;
    } finally {
      isUploadingImage.value = false;
    }
  };

  return {
    banners, meta, query, loading, listError, mutationError, refresh, busy,
    isSubmitting, isUploadingImage, deletingId, loadingId, togglingId,
    fetchBannerById, saveBanner, toggleBanner, deleteBanner, uploadImage, removeImage,
  };
};
