import type { PaginationLinks, PaginationMeta } from "~~/types/common/pagination";
import type { MediaResource } from "~~/types/media";

export interface AdminStoryGroupPayload {
  title: string;
  is_active: boolean;
  sort_order: number;
  starts_at: string | null;
  ends_at: string | null;
}

export interface AdminStoryGroup extends AdminStoryGroupPayload {
  id: number;
  cover?: MediaResource | null;
}

export type StoryMediaType = "image" | "video";

export interface AdminStoryItemPayload {
  media_type: StoryMediaType;
  link_url: string | null;
  sort_order: number;
  duration_seconds: number | null;
}

export interface AdminStoryItem extends AdminStoryItemPayload {
  id: number;
  media?: MediaResource | null;
}

export interface AdminStoryListResponse<T> {
  data: T[];
  links?: PaginationLinks;
  meta?: PaginationMeta;
  message: string;
}

export interface AdminStoryResponse<T> {
  data: T;
  message: string;
}

export interface AdminStoryDeleteResponse {
  data: unknown[];
  message: string;
}

export interface AdminStoriesQuery {
  page: number;
  per_page: number;
}
