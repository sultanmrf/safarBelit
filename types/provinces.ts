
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


export interface Province {
  id: number;
  name: string;
  slug: string;
  description: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProvincesListResponse {
  data: Province[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface ProvinceResponse {
  data: Province;
  message: string;
}

export interface ProvinceMutationResponse {
  data: Province | Record<string, never>;
  message: string;
}

export interface ProvincePayload {
  name?: string;
  slug?: string;
  description?: string;
  sort_order?: number;
}

export interface ProvincesQuery {
  q?: string;
  page?: number;
  per_page?: number;
}
