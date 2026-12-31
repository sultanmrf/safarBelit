import type { Ref } from "vue";
import type {
  AdminStoryGroup,
  AdminStoryGroupPayload,
  AdminStoryItem,
  AdminStoryItemPayload,
  AdminStoryListResponse,
  AdminStoryResponse,
  AdminStoriesQuery,
} from "~~/types/story";
import type { PaginationMeta } from "~~/types/common/pagination";
import type { MediaResource, MediaMutationResponse } from "~~/types/media";
import { useStoryGroupsRepository } from "~~/repositories/dashboard/story-groups.repository";

function readAdminApiErrorMessage(error: unknown): string | null {
  if (!error) return null;
  if (typeof error === "string") return error;
  if (typeof error === "object") {
    const record = error as { message?: string; errors?: Record<string, string[]> };
    const firstKey = Object.keys(record.errors ?? {})[0];
    const firstMessage = firstKey ? record.errors?.[firstKey]?.[0] : undefined;
    return firstMessage ?? record.message ?? "خطا در ارتباط با سرور";
  }
  return "خطا در ارتباط با سرور";
}

function useStoryCollection<T extends { id: number }, P>(
  repository: {
    list: (query: AdminStoriesQuery) => Promise<AdminStoryListResponse<T> | null>;
    show: (id: number) => Promise<AdminStoryResponse<T> | null>;
    create: (payload: P) => Promise<AdminStoryResponse<T> | null>;
    update: (id: number, payload: P) => Promise<AdminStoryResponse<T> | null>;
    destroy: (id: number) => Promise<unknown>;
    upload: (id: number, file: File) => Promise<MediaMutationResponse | null>;
    remove: (id: number) => Promise<unknown>;
    error: Ref<unknown>;
  },
  enabled = true,
  loadList = true,
) {
  const items = shallowRef<T[]>([]);
  const meta = ref<PaginationMeta | null>(null);
  const query = reactive<AdminStoriesQuery>({ page: 1, per_page: 20 });
  const loading = ref(false);
  const isSubmitting = ref(false);
  const isUploadingMedia = ref(false);
  const deletingId = ref<number | null>(null);
  const loadingId = ref<number | null>(null);
  const listError = ref<string | null>(null);

  const mutationError = computed(() => readAdminApiErrorMessage(repository.error.value));
  const busy = computed(() => loading.value || isSubmitting.value || isUploadingMedia.value ||
    deletingId.value !== null || loadingId.value !== null);

  const fetchItems = async () => {
    if (!enabled || !loadList || loading.value) return;
    loading.value = true;
    listError.value = null;
    try {
      const response = await repository.list({ ...query });
      if (!response) {
        items.value = [];
        meta.value = null;
        listError.value = mutationError.value ?? "خطا در دریافت فهرست";
        return;
      }
      items.value = response.data;
      meta.value = response.meta ?? null;
    } finally {
      loading.value = false;
    }
  };

  const fetchItemById = async (id: number): Promise<T | null> => {
    if (!enabled || busy.value) return null;
    loadingId.value = id;
    try {
      const result = await repository.show(id);
      return result?.data ?? null;
    } finally {
      loadingId.value = null;
    }
  };

  const saveItem = async (id: number | null, payload: P): Promise<T | null> => {
    if (!enabled || busy.value) return null;
    isSubmitting.value = true;
    try {
      const result = id === null
        ? await repository.create(payload)
        : await repository.update(id, payload);
      if (!result?.data || !Number.isSafeInteger(result.data.id)) return null;
      await fetchItems();
      return result.data;
    } finally {
      isSubmitting.value = false;
    }
  };

  const deleteItem = async (id: number): Promise<boolean> => {
    if (!enabled || busy.value) return false;
    deletingId.value = id;
    try {
      if (!await repository.destroy(id)) return false;
      if (items.value.length === 1 && query.page > 1) {
        query.page--;
      }
      await fetchItems();
      return true;
    } finally {
      deletingId.value = null;
    }
  };

  const uploadMedia = async (id: number, file: File): Promise<MediaResource | null> => {
    if (!enabled || busy.value) return null;
    isUploadingMedia.value = true;
    try {
      const result = await repository.upload(id, file);
      if (!result?.data?.url) return null;
      await fetchItems();
      return result.data;
    } finally {
      isUploadingMedia.value = false;
    }
  };

  const removeMedia = async (id: number): Promise<boolean> => {
    if (!enabled || busy.value) return false;
    isUploadingMedia.value = true;
    try {
      if (!await repository.remove(id)) return false;
      await fetchItems();
      return true;
    } finally {
      isUploadingMedia.value = false;
    }
  };

  const goToPage = async (page: number) => {
    if (busy.value || page === query.page || page < 1 || !meta.value || page > meta.value.last_page) return;
    query.page = page;
    await fetchItems();
  };

  if (loadList) onMounted(fetchItems);

  return {
    items, meta, query, loading, busy, listError, mutationError, isSubmitting,
    isUploadingMedia, deletingId, loadingId, fetchItems, fetchItemById,
    saveItem, deleteItem, uploadMedia, removeMedia, goToPage,
  };
}

export const useAdminStoryGroups = (loadList = true) => {
  const repository = useStoryGroupsRepository();
  return useStoryCollection<AdminStoryGroup, AdminStoryGroupPayload>({
    list: repository.list,
    show: repository.show,
    create: repository.create,
    update: repository.update,
    destroy: repository.destroy,
    upload: repository.uploadCover,
    remove: repository.deleteCover,
    error: repository.error,
  }, true, loadList);
};

export const useAdminStoryItems = (groupId: number, loadList = true) => {
  const repository = useStoryGroupsRepository();
  return useStoryCollection<AdminStoryItem, AdminStoryItemPayload>({
    list: (query) => repository.listItems(groupId, query),
    show: (id) => repository.showItem(groupId, id),
    create: (payload) => repository.createItem(groupId, payload),
    update: (id, payload) => repository.updateItem(groupId, id, payload),
    destroy: (id) => repository.destroyItem(groupId, id),
    upload: (id, file) => repository.uploadItemMedia(groupId, id, file),
    remove: (id) => repository.deleteItemMedia(groupId, id),
    error: repository.error,
  }, Number.isSafeInteger(groupId) && groupId > 0, loadList);
};
