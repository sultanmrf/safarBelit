
export interface AmenityCategory {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface AmenityCategoryPayload {
  name?: string;
  slug?: string;
  sort_order?: number;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface PaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  links: PaginationLink[];
  path: string;
  per_page: number;
  to: number | null;
  total: number;
}

export interface PaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface AmenityCategoriesListResponse {
  data: AmenityCategory[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface AmenityCategoryResponse {
  data: AmenityCategory;
  message: string;
}

export interface AmenityCategoryMutationResponse {
  data: AmenityCategory | Record<string, never>;
  message: string;
}

export interface AmenityCategoriesQuery {
  q?: string;
  page?: number;
  per_page?: number;
}

export interface ApiValidationError {
  message: string;
  errors: Record<string, string[]>;
}
