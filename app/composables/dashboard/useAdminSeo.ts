import { useSeoRepository } from "~~/repositories/dashboard/seo.repository";
import {
  createEmptySeoAdminForm,
  seoAdminFormToPayload,
  seoMetadataToAdminForm,
  type SeoAdminFormState,
  type SeoApiResponse,
  type SeoOwnerKey,
  type SeoOwnerType,
} from "~~/types/seo";

const defaultErrorMessage = "عملیات ناموفق بود. دوباره تلاش کنید.";

const extractErrorMessage = (err: unknown): string => {
  if (!err || typeof err !== "object") return defaultErrorMessage;

  const payload = err as { message?: string; errors?: Record<string, string[]> };

  if (payload.message) return payload.message;

  const firstFieldError = payload.errors
    ? Object.values(payload.errors).flat()[0]
    : undefined;

  return firstFieldError ?? defaultErrorMessage;
};

export const useAdminSeo = (
  ownerType: MaybeRefOrGetter<SeoOwnerType>,
  ownerKey: MaybeRefOrGetter<SeoOwnerKey | null | undefined>,
) => {
  const repository = useSeoRepository();

  const form = ref<SeoAdminFormState>(createEmptySeoAdminForm());
  const isLoading = ref(false);
  const isSaving = ref(false);
  const loadError = ref<string | null>(null);

  const canManage = computed(() => {
    const key = toValue(ownerKey);
    return key !== null && key !== undefined && key !== "";
  });

  const applyResponse = (response: SeoApiResponse) => {
    form.value = seoMetadataToAdminForm(
      response.data.override,
      response.data.resolved,
    );
  };

  const resetForm = () => {
    form.value = createEmptySeoAdminForm();
    loadError.value = null;
  };

  const loadSeo = async (): Promise<boolean> => {
    if (!canManage.value) {
      resetForm();
      return false;
    }

    const type = toValue(ownerType);
    const key = toValue(ownerKey) as SeoOwnerKey;

    isLoading.value = true;
    loadError.value = null;

    const result = await repository.fetchByOwner(type, key);

    isLoading.value = false;

    if (!result) {
      loadError.value = extractErrorMessage(repository.error.value);
      return false;
    }

    applyResponse(result);
    return true;
  };

  const saveSeo = async (): Promise<boolean> => {
    if (!canManage.value || isSaving.value) return false;

    const type = toValue(ownerType);
    const key = toValue(ownerKey) as SeoOwnerKey;

    isSaving.value = true;

    const result = await repository.update(
      type,
      key,
      seoAdminFormToPayload(form.value),
    );

    isSaving.value = false;

    if (!result) return false;

    applyResponse(result);
    return true;
  };

  watch(
    () => toValue(ownerKey),
    (key) => {
      if (key !== null && key !== undefined && key !== "") {
        loadSeo();
      } else {
        resetForm();
      }
    },
    { immediate: true },
  );

  return {
    form,
    isLoading,
    isSaving,
    loadError,
    mutationError: repository.error,
    canManage,
    loadSeo,
    saveSeo,
    getMutationErrorMessage: () =>
      extractErrorMessage(repository.error.value),
  };
};