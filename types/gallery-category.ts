export interface GalleryCategory {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
}

export interface GalleryCategoryPayload {
  name?: string;
  slug?: string;
  sort_order?: number;
}

export interface GalleryCategoriesListResponse {
  data: GalleryCategory[];
  message: string;
}

export interface GalleryCategoryResponse {
  data: GalleryCategory;
  message: string;
}

export interface GalleryCategoryDeleteResponse {
  data: unknown[];
  message: string;
}
