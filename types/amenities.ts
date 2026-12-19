import type { MediaResource } from "./media";
import type {
  PaginationLink,
  PaginationLinks,
  PaginationMeta,
} from "./common/pagination";

export type {
  PaginationLink,
  PaginationLinks,
  PaginationMeta,
};

export interface AmenityCategory {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
}

export interface Amenities {
  id: number;
  name: string;
  slug: string;
  category: AmenityCategory;
  is_active: boolean;
  image?: MediaResource | null;
}

export interface AmenitiesPayload {
  amenity_category_id: number;
  name: string;
  slug: string;
  is_active: boolean;
}

export interface AmenitiesListResponse {
  data: Amenities[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface AmenitiesResponse {
  data: Amenities;
  message: string;
}

export interface AmenitiesMutationResponse {
  data: Amenities | Record<string, never>;
  message: string;
}

export interface AmenitiesQuery {
  q?: string;
  page?: number;
  per_page?: number;
}
