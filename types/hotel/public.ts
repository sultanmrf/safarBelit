import type { Amenities } from "../amenities";
import type {
  PaginationLinks,
  PaginationMeta,
} from "../common/pagination";
import type { MediaResource } from "../media";
import type {
  HotelCityEmbed,
  HotelGalleryMedia,
  HotelPriceBasis,
  HotelProvinceEmbed,
  HotelRoom,
  HotelStreetEmbed,
  HotelTypeEmbed,
} from "./shared";

export type { PaginationLinks, PaginationMeta };

export interface HotelListItem {
  id: number;
  name: string;
  slug: string;
  city: HotelCityEmbed;
  province?: HotelProvinceEmbed | null;
  hotel_type?: HotelTypeEmbed | null;
  star_rating: number | null;
  address: string | null;
  short_description: string | null;
  featured_image?: MediaResource | null;
  is_hunt: boolean;
  average_rating: number | null;
  reviews_count: number;
  display_price: number | null;
  price_basis: HotelPriceBasis | null;
  total_price: number | null;
  room_meal_plan_id: number | null;
}

export interface HotelPolicy {
  title: string;
  body: string;
  sort_order: number;
}

export interface HotelReview {
  author_name: string;
  rating: number;
  body: string;
  manager_reply: string | null;
  created_at: string;
}

export interface HotelNearbyAttractionTypeEmbed {
  id: number;
  name: string;
  slug: string;
}

export interface HotelNearbyAttraction {
  id: number;
  name: string;
  address: string | null;
  description: string | null;
  city: HotelCityEmbed;
  type: HotelNearbyAttractionTypeEmbed;
  distance_meters: number | null;
  distance_kilometers: number | null;
  drive_minutes: number | null;
  walk_minutes: number | null;
  sort_order: number;
}

export interface HotelDetail {
  id: number;
  name: string;
  full_name: string | null;
  slug: string;
  description: string | null;
  short_description: string | null;
  food_menu?: string | null;
  star_rating: number | null;
  address: string | null;
  year_built: number | null;
  year_renovated: number | null;
  floor_count: number | null;
  total_rooms: number | null;
  check_in_time: string | null;
  check_out_time: string | null;
  is_hunt: boolean;
  average_rating: number | null;
  featured_image?: MediaResource | null;
  intro_video?: MediaResource | null;
  city?: HotelCityEmbed | null;
  province?: HotelProvinceEmbed | null;
  hotel_type?: HotelTypeEmbed | null;
  street?: HotelStreetEmbed | null;
  amenities?: Amenities[];
  rooms?: HotelRoom[];
  gallery?: HotelGalleryMedia[];
  policies?: HotelPolicy[];
  nearby_attractions?: HotelNearbyAttraction[];
}

/** جزئیات عمومی هتل — مطابق HotelResource */
export type Hotel = HotelDetail;

export interface HotelDetailResponse {
  data: HotelDetail;
  message: string;
}

export interface HotelsPublicQuery {
  q?: string;
  city_id?: number;
  hotel_type_id?: number;
  star_rating?: number;
  is_hunt?: boolean;
  meal_plan?: string;
  min_price?: number;
  max_price?: number;
  check_in?: string;
  check_out?: string;
  sort_by?: string;
  page?: number;
  per_page?: number;
}

export interface HotelsListResponse {
  data: HotelListItem[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}