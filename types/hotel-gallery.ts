import type { GalleryCategory } from "~~/types/gallery-category";
import type { PaginationLinks, PaginationMeta } from "~~/types/common/pagination";

export interface GalleryMedia {
  id: number;
  name: string;
  mime_type: string;
  url: string;
  category?: GalleryCategory | null;
  is_active?: boolean;
  sort_order?: number;
}

export interface GalleryMediaUploadResponse {
  data: GalleryMedia | GalleryMedia[];
  message: string;
}

export interface GalleryMediaListResponse {
  data: GalleryMedia[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface GalleryMediaResponse {
  data: GalleryMedia;
  message: string;
}

export interface GalleryMediaDeleteResponse {
  data: Record<string, never> | unknown[];
  message: string;
}

export interface GalleryReorderItem {
  id: number;
  sort_order: number;
}

export interface GalleryReorderResponse {
  data: GalleryMedia[];
  message: string;
}
