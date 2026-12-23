import type {
  PaginationLinks,
  PaginationMeta,
} from "./common/pagination";

/** عضو فهرست عمومی `GET /api/v1/hotel-types` (فقط نوع‌های فعال) */
export interface HotelType {
  id: number;
  name: string;
  slug: string;
}

export interface HotelTypesPublicListResponse {
  data: HotelType[];
  links?: PaginationLinks;
  meta?: PaginationMeta;
  message?: string;
}

/** `AdminHotelTypeResource` — مدیریت */
export interface AdminHotelType {
  id: number;
  name: string;
  slug: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface AdminHotelTypesListResponse {
  data: AdminHotelType[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface AdminHotelTypeResponse {
  data: AdminHotelType;
  message: string;
}

export interface AdminHotelTypeMutationResponse {
  data: AdminHotelType | Record<string, never>;
  message: string;
}

/** ورودی `POST/PUT/PATCH /api/v1/admin/hotel-types` */
export interface AdminHotelTypePayload {
  name?: string;
  slug?: string;
  is_active?: boolean;
  sort_order?: number;
}

export interface AdminHotelTypesQuery {
  q?: string;
  page?: number;
  per_page?: number;
}

/** @deprecated از `HotelTypesPublicListResponse` استفاده کنید */
export type HotelTypesListResponse = HotelTypesPublicListResponse;