import type {
  SeoApiResponse,
  SeoMetadataPayload,
  SeoOwnerKey,
  SeoOwnerType,
  SeoStaticPageKey,
} from "~~/types/seo";

export const useSeoRepository = () => {
  const { get, post, put, del, error } = useHttp();
  const config = useRuntimeConfig();

  const ownerUrl = (type: SeoOwnerType, key: SeoOwnerKey) =>
    `${config.public.apiBase}/admin/seo/${type}/${encodeURIComponent(String(key))}`;

  const staticPageOgImageUrl = (key: SeoStaticPageKey) =>
    `${config.public.apiBase}/admin/seo/static-pages/${key}/og-image`;

  /**
   * GET /api/v1/admin/seo/{type}/{key}
   * پاسخ شامل override و resolved است.
   */
  const getByOwner = (type: SeoOwnerType, key: SeoOwnerKey) => {
    return useAPIFetch<SeoApiResponse>(ownerUrl(type, key), {
      key: `admin-seo-${type}-${key}`,
      showLoading: false,
    });
  };

  const fetchByOwner = (type: SeoOwnerType, key: SeoOwnerKey) => {
    return get<SeoApiResponse>(ownerUrl(type, key), { showLoading: false });
  };

  /**
   * PUT /api/v1/admin/seo/{type}/{key}
   * برای static_page فیلد og_image_id پذیرفته نمی‌شود.
   */
  const update = (
    type: SeoOwnerType,
    key: SeoOwnerKey,
    payload: SeoMetadataPayload,
  ) => {
    return put<SeoApiResponse>(ownerUrl(type, key), payload);
  };

  /**
   * DELETE /api/v1/admin/seo/{type}/{key}
   * حذف overrideهای متنی و پرچم‌ها (نه رسانه صفحه ثابت).
   */
  const remove = (type: SeoOwnerType, key: SeoOwnerKey) => {
    return del<SeoApiResponse>(ownerUrl(type, key));
  };

  /**
   * POST /api/v1/admin/seo/static-pages/{key}/og-image
   */
  const uploadStaticPageOgImage = (key: SeoStaticPageKey, file: File) => {
    const body = new FormData();
    body.append("file", file);

    return post<SeoApiResponse>(staticPageOgImageUrl(key), body);
  };

  /**
   * DELETE /api/v1/admin/seo/static-pages/{key}/og-image
   */
  const deleteStaticPageOgImage = (key: SeoStaticPageKey) => {
    return del<SeoApiResponse>(staticPageOgImageUrl(key));
  };

  return {
    getByOwner,
    fetchByOwner,
    update,
    delete: remove,
    uploadStaticPageOgImage,
    deleteStaticPageOgImage,
    error,
  };
};