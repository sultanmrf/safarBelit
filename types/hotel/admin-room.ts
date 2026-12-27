import type {
  PaginationLinks,
  PaginationMeta,
} from "~~/types/common/pagination";
import type { MediaResource } from "~~/types/media";
import type { RoomMealPlan } from "~~/types/hotel/shared";

export type { RoomMealPlan };

export interface AdminRoom {
  id: number;
  name: string;
  description: string | null;
  base_capacity: number;
  extra_capacity: number;
  bed_count: number | null;
  is_active: boolean;
  sort_order: number;
  featured_image?: MediaResource | null;
  meal_plans?: RoomMealPlan[];
}

export interface AdminRoomsQuery {
  page?: number;
  per_page?: number;
}

export interface AdminRoomsListResponse {
  data: AdminRoom[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface AdminRoomResponse {
  data: AdminRoom;
  message: string;
}

export interface AdminRoomMutationResponse {
  data: AdminRoom;
  message: string;
}

export interface AdminRoomDeleteResponse {
  data: Record<string, never>;
  message: string;
}

export interface RoomMealPlanWriteItem {
  meal_plan_type: string;
  base_price?: number | null;
  is_active?: boolean;
  sort_order?: number;
}

export interface AdminRoomCreatePayload {
  name: string;
  description?: string | null;
  base_capacity: number;
  extra_capacity?: number;
  bed_count?: number | null;
  is_active?: boolean;
  sort_order?: number;
  meal_plans: RoomMealPlanWriteItem[];
}

export interface AdminRoomUpdatePayload {
  name?: string;
  description?: string | null;
  base_capacity?: number;
  extra_capacity?: number;
  bed_count?: number | null;
  is_active?: boolean;
  sort_order?: number;
}

export interface AdminRoomMealPlan {
  id: number;
  meal_plan_type: string;
  meal_plan_label: string;
  base_price: number | null;
  is_active: boolean;
  sort_order: number;
}

export interface AdminRoomMealPlansListResponse {
  data: AdminRoomMealPlan[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface AdminRoomMealPlanResponse {
  data: AdminRoomMealPlan;
  message: string;
}

export interface AdminRoomMealPlanMutationResponse {
  data: AdminRoomMealPlan;
  message: string;
}

export interface AdminRoomMealPlanDeleteResponse {
  data: Record<string, never>;
  message: string;
}

export interface RoomMealPlanCreatePayload {
  meal_plan_type: string;
  base_price?: number | null;
  is_active?: boolean;
  sort_order?: number;
}

export interface RoomMealPlanUpdatePayload {
  meal_plan_type?: string;
  base_price?: number | null;
  is_active?: boolean;
  sort_order?: number;
}

export interface MealPlanTypeOption {
  value: string;
  label: string;
}

export interface MealPlanTypesResponse {
  data: MealPlanTypeOption[];
  message: string;
}

export interface AdminHotelRoomFormData {
  name: string;
  description: string;
  base_capacity: number;
  extra_capacity: number;
  bed_count: number | null;
  is_active: boolean;
  sort_order: number;
  featuredImageUrl: string | null;
  createMealPlans: RoomMealPlanWriteItem[];
}