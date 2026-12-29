import type { PaginationLinks, PaginationMeta } from "~~/types/common/pagination";

export interface HotelPolicyPayload {
  title: string;
  body: string;
  sort_order: number;
}

export interface HotelPolicy extends HotelPolicyPayload {
  id: number;
}

export interface HotelPoliciesListResponse {
  data: HotelPolicy[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface HotelPolicyResponse {
  data: HotelPolicy;
  message: string;
}

export interface HotelPolicyDeleteResponse {
  data: unknown;
  message: string;
}
