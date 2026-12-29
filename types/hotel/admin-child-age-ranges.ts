import type { PaginationLinks, PaginationMeta } from "~~/types/common/pagination";

export interface ChildAgeRangePayload {
  min_age: number;
  max_age: number;
}

export interface ChildAgeRange extends ChildAgeRangePayload {
  id: number;
}

export interface ChildAgeRangesListResponse {
  data: ChildAgeRange[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface ChildAgeRangeResponse {
  data: ChildAgeRange;
  message: string;
}

export interface ChildAgeRangeDeleteResponse {
  data: unknown;
  message: string;
}
