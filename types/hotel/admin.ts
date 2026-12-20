import type { Amenities } from "../amenities";
import type {
  PaginationLinks,
  PaginationMeta,
} from "../common/pagination";
import type { MediaResource } from "../media";
import type {
  FoodMenuType,
  HotelDistance,
  TransportType,
} from "../legacy-hotel";
import type {
  HotelCityEmbed,
  HotelProvinceEmbed,
  HotelStreetEmbed,
  HotelTypeEmbed,
} from "./shared";

/** یک ردیف امکان در فرم — `id` برای `amenity_ids` در API */
export interface AdminHotelFormAmenity {
  id: number;
  title: string;
  icon: string;
  type: "hotel" | "room";
}

/**
 * فیلدهای فرم که در `POST /api/v1/admin/hotels` (HotelPayload) نیستند.
 * @see docs/routes/api-v1-admin-hotels-store.md
 */
export interface AdminHotelFormExtraFields {
  price: number;
  discountPrice: number;
  discountPercentage: number;
  foodMenuType: FoodMenuType;
  latitude: number;
  longitude: number;
  distances: HotelDistance[];
  thumbnail: string;
  gallery: string[];
  video: string;
  videoPoster: string;
}

/**
 * مدل فرم ثبت/ویرایش هتل در پنل ادمین.
 * فیلدهای سطح بالا (به‌جز `extra`) به `HotelPayload` نگاشت می‌شوند.
 */
export interface AdminHotelFormData {
  id?: number;
  /** slug شهر برای Select — هنگام ارسال به `city_id` تبدیل می‌شود */
  citySlug: string;
  /** شناسه شهر پس از resolve (ویرایش از AdminHotel) */
  cityId: number | null;
  /** slug نوع هتل برای Select */
  hotelTypeSlug: string;
  hotelTypeId: number | null;
  streetId: number | null;
  name: string;
  slug: string;
  fullName: string | null;
  description: string;
  shortDescription: string | null;
  starRating: number;
  address: string;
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
  amenities: AdminHotelFormAmenity[];
  extra: AdminHotelFormExtraFields;
}

export type AdminHotelFormTransportType = TransportType;

export interface AdminHotel {
  id: number;
  city_id: number;
  street_id: number | null;
  hotel_type_id: number | null;
  name: string;
  full_name: string | null;
  slug: string;
  description: string | null;
  short_description: string | null;
  star_rating: number | null;
  address: string | null;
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
  average_rating: number | null;
  reviews_count?: number;
  city?: HotelCityEmbed | null;
  province?: HotelProvinceEmbed | null;
  hotel_type?: HotelTypeEmbed | null;
  street?: HotelStreetEmbed | null;
  featured_image?: MediaResource | null;
  intro_video?: MediaResource | null;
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
  star_rating?: number | null;
  address?: string | null;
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