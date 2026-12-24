import type { PaginationLinks, PaginationMeta } from "./common/pagination";
import type { MediaResource } from "./media";

export type { PaginationLinks, PaginationMeta };

export interface StreetCity {
  id: number;
  name: string;
  slug: string;
  short_description?: string | null;
  province?: { id: number; name: string; slug: string } | null;
  featured_image?: MediaResource | null;
}

export interface Street {
  id: number;
  name: string;
  city: StreetCity | null;
}

export interface StreetsListResponse {
  data: Street[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface StreetResponse {
  data: Street;
  message: string;
}

export interface StreetMutationResponse {
  data: Street | Record<string, never>;
  message: string;
}

export interface StreetPayload {
  city_id?: number;
  name?: string;
}

export interface StreetsQuery {
  q?: string;
  city_id?: number;
  page?: number;
  per_page?: number;
}
