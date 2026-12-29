import type { AdminCategory, AdminCategoryPayload, AdminCategoryResource } from "~~/types/admin-category";
import type { PaginationMeta } from "~~/types/common/pagination";
import { useAdminCategoriesRepository } from "~~/repositories/dashboard/admin-categories.repository";

export const useAdminCategories = (resource: AdminCategoryResource) => {
  const repository = useAdminCategoriesRepository(resource);
  const categories = ref<AdminCategory[]>([]);
  const meta = ref<PaginationMeta | null>(null);
  const page = ref(1);
  const loading = ref(false);
  const isSubmitting = ref(false);
  const listError = ref<string | null>(null);
  const mutationError = computed(() => {
    const error = repository.error.value;
    if (typeof error === "string") return error;
    if (error && typeof error === "object") {
      const record = error as { message?: string; errors?: Record<string, string[]> };
      const key = Object.keys(record.errors ?? {})[0];
      return (key ? record.errors?.[key]?.[0] : undefined) ?? record.message ?? "خطا در ارتباط با سرور";
    }
    return null;
  });

  const fetchCategories = async () => {
    if (loading.value) return;
    loading.value = true;
    listError.value = null;
    const result = await repository.list(page.value);
    if (result) {
      categories.value = result.data;
      meta.value = result.meta;
      if (!categories.value.length && page.value > 1) page.value--;
    } else {
      categories.value = [];
      meta.value = null;
      listError.value = mutationError.value ?? "خطا در دریافت فهرست";
    }
    loading.value = false;
  };

  const saveCategory = async (id: number | null, payload: AdminCategoryPayload) => {
    if (isSubmitting.value || loading.value) return false;
    isSubmitting.value = true;
    try {
      const result = id === null ? await repository.create(payload) : await repository.update(id, payload);
      if (!result?.data) return false;
      await fetchCategories();
      return true;
    } finally {
      isSubmitting.value = false;
    }
  };

  const deleteCategory = async (id: number) => {
    if (isSubmitting.value || loading.value) return false;
    isSubmitting.value = true;
    try {
      if (!await repository.destroy(id)) return false;
      await fetchCategories();
      return true;
    } finally {
      isSubmitting.value = false;
    }
  };

  watch(page, fetchCategories, { immediate: true });

  return { categories, meta, page, loading, isSubmitting, listError, mutationError, fetchCategories, saveCategory, deleteCategory };
};
