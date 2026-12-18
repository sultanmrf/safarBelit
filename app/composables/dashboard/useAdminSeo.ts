import { useArticlesRepository } from "~~/repositories/dashboard/articles.repository";
import {
  useSeoOwnerMediaRepository,
  type SeoFeaturedImageOwnerType,
} from "~~/repositories/dashboard/seo-owner-media.repository";
import { useSeoRepository } from "~~/repositories/dashboard/seo.repository";
import {
  createEmptySeoAdminForm,
  seoAdminFormToPayload,
  seoMetadataToAdminForm,
  type SeoAdminFormState,
  type SeoApiResponse,
  type SeoOwnerKey,
  type SeoOwnerType,
  type SeoStaticPageKey,
} from "~~/types/seo";

const isFeaturedImageOwnerType = (
  type: SeoOwnerType,
): type is SeoFeaturedImageOwnerType =>
  type === "city" ||
  type === "province" ||
  type === "hotel" ||
  type === "landing" ||
  type === "attraction";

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
  const articlesRepository = useArticlesRepository();
  const ownerMediaRepository = useSeoOwnerMediaRepository();

  const form = ref<SeoAdminFormState>(createEmptySeoAdminForm());
  const isLoading = ref(false);
  const isSaving = ref(false);
  const isUploadingOgImage = ref(false);
  const loadError = ref<string | null>(null);

  const canManage = computed(() => {
    const key = toValue(ownerKey);
    return key !== null && key !== undefined && key !== "";
  });

  const applyResponse = (response: SeoApiResponse) => {
    form.value = seoMetadataToAdminForm(
      response.data.override,
      response.data.resolved,
      toValue(ownerType),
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

    const payload = seoAdminFormToPayload(form.value);
    if (type === "static_page") {
      delete payload.og_image_id;
    }

    const result = await repository.update(type, key, payload);

    isSaving.value = false;

    if (!result) return false;

    applyResponse(result);
    return true;
  };

  const uploadOgImage = async (file: File): Promise<string | null> => {
    if (!canManage.value || isUploadingOgImage.value) return null;

    const type = toValue(ownerType);
    const key = toValue(ownerKey) as SeoOwnerKey;

    isUploadingOgImage.value = true;

    try {
      if (type === "static_page") {
        const result = await repository.uploadStaticPageOgImage(
          key as SeoStaticPageKey,
          file,
        );
        if (!result) return null;

        applyResponse(result);
        return form.value.og_image_preview;
      }

      if (type === "article" && typeof key === "number") {
        const mediaResult = await articlesRepository.uploadContentMedia(
          key,
          file,
        );
        const media = mediaResult?.data;
        if (!media) return null;

        const persisted = await repository.update(type, key, {
          og_image_id: media.id,
        });
        if (!persisted) return null;

        applyResponse(persisted);
        return form.value.og_image_preview;
      }

      if (isFeaturedImageOwnerType(type) && typeof key === "number") {
        const mediaResult = await ownerMediaRepository.uploadFeaturedImage(
          type,
          key,
          file,
        );
        const media = mediaResult?.data;
        if (!media) return null;

        const persisted = await repository.update(type, key, {
          og_image_id: media.id,
        });
        if (!persisted) return null;

        applyResponse(persisted);
        return form.value.og_image_preview;
      }

      return null;
    } finally {
      isUploadingOgImage.value = false;
    }
  };

  const removeOgImage = async (): Promise<boolean> => {
    if (!canManage.value || isUploadingOgImage.value) return false;

    const type = toValue(ownerType);
    const key = toValue(ownerKey) as SeoOwnerKey;
    const mediaId = form.value.og_image_id;

    isUploadingOgImage.value = true;

    try {
      if (type === "static_page") {
        const result = await repository.deleteStaticPageOgImage(
          key as SeoStaticPageKey,
        );
        if (!result) return false;

        applyResponse(result);
        return true;
      }

      if (type === "article" && typeof key === "number") {
        if (mediaId) {
          await articlesRepository.deleteContentMedia(key, mediaId);
        }

        const cleared = await repository.update(type, key, { og_image_id: null });
        if (!cleared) return false;

        applyResponse(cleared);
        return true;
      }

      if (isFeaturedImageOwnerType(type) && typeof key === "number") {
        const cleared = await repository.update(type, key, { og_image_id: null });
        if (!cleared) return false;

        applyResponse(cleared);
        return true;
      }

      return false;
    } finally {
      isUploadingOgImage.value = false;
    }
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
    isUploadingOgImage,
    loadError,
    mutationError: repository.error,
    canManage,
    loadSeo,
    saveSeo,
    uploadOgImage,
    removeOgImage,
    getMutationErrorMessage: () =>
      extractErrorMessage(
        repository.error.value ??
          articlesRepository.error.value ??
          ownerMediaRepository.error.value,
      ),
  };
};