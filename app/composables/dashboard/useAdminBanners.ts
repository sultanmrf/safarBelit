import type {
  AdminBanner,
  AdminBannerPayload,
  AdminBannersListResponse,
  AdminBannersQuery,
} from "~~/types/banner";
import { useAdminBannersRepository } from "~~/repositories/dashboard/banners.repository";

export function readAdminApiErrorMessage(error: unknown): string | null {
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

  const response = computed(() => data.value as AdminBannersListResponse | null);
  const banners = computed<AdminBanner[]>(() => response.value?.data ?? []);
  const meta = computed(() => response.value?.meta ?? null);
  const listError = computed(() => readAdminApiErrorMessage(fetchError.value));
  const mutationError = computed(() => readAdminApiErrorMessage(repository.error.value));

  const deletingId = ref<number | null>(null);
  const togglingId = ref<number | null>(null);

  const busy = computed(() => deletingId.value !== null || togglingId.value !== null);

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

  return {
    banners, meta, query, loading, listError, mutationError, refresh, busy,
    deletingId, togglingId, toggleBanner, deleteBanner,
  };
};

export const useAdminBannerDetails = (id: number) => {
  const repository = useAdminBannersRepository();
  const { data, pending: loading, error, refresh } = repository.getById(id);

  const banner = computed<AdminBanner | null>(() => {
    const response = data.value as unknown as { data: AdminBanner } | null;
    return response?.data ?? null;
  });

  return { banner, loading, error, refresh };
};
