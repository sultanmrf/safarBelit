import type {
  GalleryCategoriesListResponse,
  GalleryCategory,
  GalleryCategoryPayload,
} from "~~/types/gallery-category";
import { useGalleryCategoriesRepository } from "~~/repositories/dashboard/gallery-categories.repository";

function readApiErrorMessage(error: unknown): string | null {
  if (!error) {
    return null;
  }

  if (typeof error === "string") {
    return error;
  }

  if (typeof error === "object") {
    const record = error as {
      message?: unknown;
      errors?: Record<string, string[]>;
    };

    if (record.errors) {
      const firstKey = Object.keys(record.errors)[0];
      const firstMessage = firstKey
        ? record.errors[firstKey]?.[0]
        : undefined;
      if (firstMessage) {
        return firstMessage;
      }
    }

    if (typeof record.message === "string" && record.message.trim()) {
      return record.message;
    }
  }

  return "خطا در ارتباط با سرور";
}

export const useGalleryCategories = () => {
  const repository = useGalleryCategoriesRepository();

  const {
    data,
    pending,
    error: fetchError,
    refresh,
  } = repository.getAll();

  const search = ref("");
  const isSubmitting = ref(false);
  const deletingId = ref<number | null>(null);

  const categories = computed<GalleryCategory[]>(() => {
    const response = data.value as unknown as GalleryCategoriesListResponse | null;
    return [...(response?.data ?? [])].sort(
      (a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name),
    );
  });

  const filteredCategories = computed<GalleryCategory[]>(() => {
    const term = search.value.trim().toLowerCase();
    if (!term) return categories.value;

    return categories.value.filter(
      (category) =>
        category.name.toLowerCase().includes(term) ||
        category.slug.toLowerCase().includes(term),
    );
  });

  const mutationMessage = computed(() =>
    readApiErrorMessage(repository.error.value),
  );

  const fetchErrorMessage = computed(() =>
    readApiErrorMessage(fetchError.value),
  );

  const createCategory = async (
    payload: GalleryCategoryPayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.create(payload);
    isSubmitting.value = false;

    if (!result?.data || typeof result.data.id !== "number") return false;

    await refresh();
    return true;
  };

  const updateCategory = async (
    categoryId: number,
    payload: GalleryCategoryPayload,
  ): Promise<boolean> => {
    isSubmitting.value = true;
    const result = await repository.update(categoryId, payload);
    isSubmitting.value = false;

    if (!result?.data || typeof result.data.id !== "number") return false;

    await refresh();
    return true;
  };

  const deleteCategory = async (categoryId: number): Promise<boolean> => {
    deletingId.value = categoryId;
    const result = await repository.delete(categoryId);
    deletingId.value = null;

    if (!result) return false;

    await refresh();
    return true;
  };

  return {
    categories,
    filteredCategories,
    loading: pending,
    fetchError,
    fetchErrorMessage,
    mutationMessage,
    search,
    isSubmitting,
    deletingId,
    refresh,
    createCategory,
    updateCategory,
    deleteCategory,
  };
};
