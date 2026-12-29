import type { MediaResource } from "../media";

export interface HotelProvinceEmbed {
  id: number;
  name: string;
  slug: string;
  featured_image?: MediaResource | null;
}

export interface HotelCityEmbed {
  id: number;
  name: string;
  slug: string;
  short_description: string | null;
  province?: HotelProvinceEmbed | null;
  featured_image?: MediaResource | null;
}

export interface HotelTypeEmbed {
  id: number;
  name: string;
  slug: string;
}

export interface HotelStreetEmbed {
  id: number;
  name: string;
}

export type HotelPriceBasis = "base_price" | "stay_average";

export type HotelFoodMenuType =
  | "بدون غذا"
  | "صبحانه"
  | "سلف سرویس"
  | "بوفه";

export interface RoomMealPlan {
  id: number;
  meal_plan_type: string;
  meal_plan_label: string;
  base_price: number | null;
  is_active: boolean;
  sort_order: number;
}

export interface HotelRoom {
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

export interface HotelGalleryCategory {
  id: number;
  name: string;
  slug: string;
}

export interface HotelGalleryMedia {
  id: number;
  name: string;
  mime_type: string;
  url: string;
  category?: HotelGalleryCategory | null;
}