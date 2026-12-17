import type {
  PaginationLink,
  PaginationLinks,
  PaginationMeta,
} from "./common/pagination";
import type { MediaResource } from "./media";

export type {
  PaginationLink,
  PaginationLinks,
  PaginationMeta,
};

/** کارت شهر در صفحه اصلی / mock قدیمی */
export interface CityCard {
  title: string;
  slug: string;
  thumbnail: string;
  link: string;
}

export interface CityProvince {
  id: number;
  name: string;
  slug: string;
}

export interface City {
  id: number;
  province_id: number;
  name: string;
  slug: string;
  short_description: string | null;
  description: string | null;
  is_featured_homepage: boolean;
  is_featured_blog: boolean;
  homepage_sort_order: number;
  blog_sort_order: number;
  province?: CityProvince | null;
  featured_image?: MediaResource | null;
  created_at: string;
  updated_at: string;
}

export interface CitiesListResponse {
  data: City[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface CityResponse {
  data: City;
  message: string;
}

export interface CityMutationResponse {
  data: City | Record<string, never>;
  message: string;
}

export interface CityPayload {
  province_id?: number;
  name?: string;
  slug?: string;
  description?: string | null;
  short_description?: string | null;
  is_featured_homepage?: boolean;
  is_featured_blog?: boolean;
  homepage_sort_order?: number;
  blog_sort_order?: number;
}

export interface CitiesQuery {
  q?: string;
  page?: number;
  per_page?: number;
}