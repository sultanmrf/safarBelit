import type {
  AdminHotelRoomFormData,
  AdminRoom,
  RoomMealPlanWriteItem,
} from "~~/types/hotel/admin-room";

export const createDefaultMealPlanDraft = (): RoomMealPlanWriteItem => ({
  meal_plan_type: "",
  is_active: true,
  sort_order: 0,
  base_price: null,
});

export const createDefaultAdminHotelRoomForm = (): AdminHotelRoomFormData => ({
  name: "",
  description: "",
  base_capacity: 2,
  extra_capacity: 0,
  bed_count: null,
  is_active: true,
  sort_order: 0,
  featuredImageUrl: null,
  createMealPlans: [createDefaultMealPlanDraft()],
});

export const mapAdminRoomToFormData = (room: AdminRoom): AdminHotelRoomFormData => ({
  name: room.name,
  description: room.description ?? "",
  base_capacity: room.base_capacity,
  extra_capacity: room.extra_capacity,
  bed_count: room.bed_count,
  is_active: room.is_active,
  sort_order: room.sort_order,
  featuredImageUrl: room.featured_image?.url ?? null,
  createMealPlans: [],
});