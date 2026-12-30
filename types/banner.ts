import type { PaginationLinks, PaginationMeta } from "~~/types/common/pagination";
import type { MediaResource } from "~~/types/media";

export interface AdminBannerPayload {
  title: string;
  placement: string;
  link_url: string | null;
  is_active: boolean;
  sort_order: number;
  starts_at: string | null;
  ends_at: string | null;
}

export interface AdminBanner extends AdminBannerPayload {
  id: number;
  image?: MediaResource | null;
}

export interface AdminBannersQuery {
  page: number;
  per_page: number;
}

export interface AdminBannersListResponse {
  data: AdminBanner[];
  links?: PaginationLinks;
  meta?: PaginationMeta;
  message: string;
}

export interface AdminBannerResponse {
  data: AdminBanner;
  message: string;
}

export interface AdminBannerDeleteResponse {
  data: unknown[];
  message: string;
}
