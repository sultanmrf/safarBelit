
/**
 * SEO metadata fields stored as manual overrides.
 * Matches the seo_metadata table.
 */
export interface SeoMetadata {
  meta_title: string | null;
  meta_description: string | null;
  canonical_url: string | null;
  is_indexable: boolean | null;
  is_followable: boolean | null;
  og_title: string | null;
  og_description: string | null;
  og_image_id: number | null;
}

/**
 * Final SEO values resolved by the backend.
 */
export interface SeoResolved {
  meta_title: string | null;
  meta_description: string | null;
  canonical_url: string | null;
  is_indexable: boolean;
  is_followable: boolean;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
}

/**
 * SEO API response.
 * GET /api/v1/admin/seo/{type}/{key}
 */
export interface SeoMetadataResponse {
  override: SeoMetadata | null;
  resolved: SeoResolved;
}

/**
 * Payload for creating or updating SEO metadata.
 * PUT /api/v1/admin/seo/{type}/{key}
 */
export interface SeoMetadataPayload {
  meta_title?: string | null;
  meta_description?: string | null;
  canonical_url?: string | null;
  is_indexable?: boolean | null;
  is_followable?: boolean | null;
  og_title?: string | null;
  og_description?: string | null;
  og_image_id?: number | null;
}

/**
 * Supported SEO owner types.
 */
export type SeoOwnerType =
  | "hotel"
  | "article"
  | "landing"
  | "attraction"
  | "city"
  | "province"
  | "static_page";

/** کلید مجاز صفحات ثابت در مسیر admin SEO */
export type SeoStaticPageKey =
  | "homepage"
  | "contact"
  | "hotels_index"
  | "articles_index"
  | "landings_index"
  | "attractions_index";

export type SeoOwnerKey = number | SeoStaticPageKey;

/**
 * API response wrapper.
 */
export interface SeoApiResponse {
  data: SeoMetadataResponse;
  message: string;
}

/**
 * مقادیر فرم تنظیمات SEO در پنل ادمین (قبل از اتصال API).
 */
export interface SeoPlaceholders {
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
}

export interface SeoAdminFormState {
  meta_title: string;
  meta_description: string;
  canonical_url: string;
  is_indexable: boolean;
  is_followable: boolean;
  og_title: string;
  og_description: string;
  og_image_id: number | null;
  og_image_preview: string | null;
}

export function createEmptySeoAdminForm(): SeoAdminFormState {
  return {
    meta_title: "",
    meta_description: "",
    canonical_url: "",
    is_indexable: true,
    is_followable: true,
    og_title: "",
    og_description: "",
    og_image_id: null,
    og_image_preview: null,
  };
}

export function resolveOgImagePreview(
  ownerType: SeoOwnerType,
  override: SeoMetadata | null,
  resolved?: SeoResolved,
): string | null {
  if (ownerType === "static_page") {
    return resolved?.og_image ?? null;
  }

  if (override?.og_image_id == null) {
    return null;
  }

  return resolved?.og_image ?? null;
}

export function seoMetadataToAdminForm(
  override: SeoMetadata | null,
  resolved?: SeoResolved,
  ownerType?: SeoOwnerType,
): SeoAdminFormState {
  return {
    meta_title: override?.meta_title ?? "",
    meta_description: override?.meta_description ?? "",
    canonical_url: override?.canonical_url ?? "",
    is_indexable: override?.is_indexable ?? true,
    is_followable: override?.is_followable ?? true,
    og_title: override?.og_title ?? "",
    og_description: override?.og_description ?? "",
    og_image_id: override?.og_image_id ?? null,
    og_image_preview: ownerType
      ? resolveOgImagePreview(ownerType, override, resolved)
      : null,
  };
}

export function seoAdminFormToPayload(
  form: SeoAdminFormState,
): SeoMetadataPayload {
  const trimOrNull = (value: string) => {
    const trimmed = value.trim();
    return trimmed.length ? trimmed : null;
  };

  return {
    meta_title: trimOrNull(form.meta_title),
    meta_description: trimOrNull(form.meta_description),
    canonical_url: trimOrNull(form.canonical_url),
    is_indexable: form.is_indexable,
    is_followable: form.is_followable,
    og_title: trimOrNull(form.og_title),
    og_description: trimOrNull(form.og_description),
    og_image_id: form.og_image_id,
  };
}
