import type { Amenities } from "../amenities";
import type {
  PaginationLinks,
  PaginationMeta,
} from "../common/pagination";
import type { MediaResource } from "../media";
import type {
  HotelCityEmbed,
  HotelFoodMenuType,
  HotelProvinceEmbed,
  HotelStreetEmbed,
  HotelTypeEmbed,
} from "./shared";

export interface AdminHotelFormData {
  id?: number;
  cityId: number | undefined;
  hotelTypeId: number | undefined;
  streetId: number | undefined;
  name: string;
  slug: string;
  fullName: string;
  description: string;
  shortDescription: string;
  foodMenu: HotelFoodMenuType | undefined;
  starRating: number | undefined;
  address: string;
  latitude: number | null;
  longitude: number | null;
  yearBuilt: number | null;
  yearRenovated: number | null;
  floorCount: number | null;
  totalRooms: number | null;
  checkInTime: string;
  checkOutTime: string;
  sortOrder: number;
  isHunt: boolean;
  isActive: boolean;
  isPublished: boolean;
  amenities: Amenities[];
  amenityIds: number[];
  featuredImageUrl: string | null;
  introVideoUrl: string | null;
  introVideoPosterUrl: string | null;
}

export interface AdminHotel {
  id: number;
  city_id?: number;
  street_id?: number | null;
  hotel_type_id?: number | null;
  name: string;
  full_name: string | null;
  slug: string;
  description: string | null;
  short_description: string | null;
  food_menu?: string | null;
  star_rating: number | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  year_built: number | null;
  year_renovated: number | null;
  floor_count: number | null;
  total_rooms: number | null;
  check_in_time: string | null;
  check_out_time: string | null;
  sort_order: number;
  is_hunt: boolean;
  is_active: boolean;
  is_published: boolean;
  city?: HotelCityEmbed | null;
  province?: HotelProvinceEmbed | null;
  hotel_type?: HotelTypeEmbed | null;
  street?: HotelStreetEmbed | null;
  featured_image?: MediaResource | null;
  intro_video?: MediaResource | null;
  intro_video_poster?: MediaResource | null;
  amenities?: Amenities[];
  created_at: string;
  updated_at: string;
}

export interface HotelPayload {
  city_id: number;
  name: string;
  slug: string;
  street_id?: number | null;
  hotel_type_id?: number | null;
  full_name?: string | null;
  description?: string | null;
  short_description?: string | null;
  food_menu?: HotelFoodMenuType | null;
  star_rating?: number | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  year_built?: number | null;
  year_renovated?: number | null;
  floor_count?: number | null;
  total_rooms?: number | null;
  check_in_time?: string | null;
  check_out_time?: string | null;
  sort_order?: number;
  is_hunt?: boolean;
  is_active?: boolean;
  is_published?: boolean;
  amenity_ids?: number[];
}

export interface HotelsAdminQuery {
  q?: string;
  city_id?: number;
  is_hunt?: boolean;
  is_active?: boolean;
  is_published?: boolean;
  page?: number;
  per_page?: number;
}

export interface AdminHotelResponse {
  data: AdminHotel;
  message: string;
}

export interface AdminHotelsListResponse {
  data: AdminHotel[];
  links: PaginationLinks;
  meta: PaginationMeta;
  message: string;
}

export interface HotelMutationResponse {
  data: AdminHotel;
  message: string;
}
