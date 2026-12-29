import type { PaginationLinks, PaginationMeta } from "~~/types/common/pagination";

export type AdminCategoryResource =
  | "attraction-categories"
  | "attraction-types"
  | "landing-categories"
  | "article-categories";

export interface AdminCategoryPayload {
  name: string;
  slug: string;
  is_active: boolean;
  sort_order: number;
}

export interface AdminCategory extends AdminCategoryPayload {
  id: number;
}

export interface AdminCategoriesListResponse {
  data: AdminCategory[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface AdminCategoryResponse {
  data: AdminCategory;
  message: string;
}
