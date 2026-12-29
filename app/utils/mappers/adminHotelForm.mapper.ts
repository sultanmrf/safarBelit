import type {
  AdminHotel,
  AdminHotelFormData,
  HotelPayload,
} from "~~/types/hotel/admin";
import { createDefaultAdminHotelForm } from "~/utils/dashboard/adminHotelFormDefaults";
import { isHotelFoodMenuType } from "~/utils/dashboard/hotelOptions";

function normalizeCoordinates(
  latitude: number | null | undefined,
  longitude: number | null | undefined,
): { latitude: number | null; longitude: number | null } {
  const validLatitude =
    typeof latitude === "number" &&
    Number.isFinite(latitude) &&
    latitude >= -90 &&
    latitude <= 90;
  const validLongitude =
    typeof longitude === "number" &&
    Number.isFinite(longitude) &&
    longitude >= -180 &&
    longitude <= 180;

  if (!validLatitude || !validLongitude) {
    return { latitude: null, longitude: null };
  }

  return { latitude, longitude };
}

export function mapAdminHotelToFormData(
  admin: AdminHotel,
): AdminHotelFormData {
  const defaults = createDefaultAdminHotelForm();
  const coordinates = normalizeCoordinates(admin.latitude, admin.longitude);

  return {
    ...defaults,
    id: admin.id,
    cityId: admin.city_id ?? admin.city?.id,
    hotelTypeId: admin.hotel_type_id ?? admin.hotel_type?.id ?? undefined,
    streetId: admin.street_id ?? admin.street?.id ?? undefined,
    name: admin.name,
    slug: admin.slug,
    fullName: admin.full_name ?? "",
    description: admin.description ?? "",
    shortDescription: admin.short_description ?? "",
    foodMenu: isHotelFoodMenuType(admin.food_menu) ? admin.food_menu : undefined,
    starRating: admin.star_rating ?? undefined,
    address: admin.address ?? "",
    latitude: coordinates.latitude,
    longitude: coordinates.longitude,
    yearBuilt: admin.year_built,
    yearRenovated: admin.year_renovated,
    floorCount: admin.floor_count,
    totalRooms: admin.total_rooms,
    checkInTime: admin.check_in_time ?? defaults.checkInTime,
    checkOutTime: admin.check_out_time ?? defaults.checkOutTime,
    sortOrder: admin.sort_order,
    isHunt: admin.is_hunt,
    isActive: admin.is_active,
    isPublished: admin.is_published,
    amenities: [...(admin.amenities ?? [])],
    amenityIds: (admin.amenities ?? []).map((amenity) => amenity.id),
    featuredImageUrl: admin.featured_image?.url ?? null,
    introVideoUrl: admin.intro_video?.url ?? null,
    introVideoPosterUrl: admin.intro_video_poster?.url ?? null,
  };
}

export function mapAdminHotelFormToHotelPayload(
  form: AdminHotelFormData,
): HotelPayload | null {
  if (typeof form.cityId !== "number" || form.cityId <= 0) {
    return null;
  }

  if (!form.name.trim() || !form.slug.trim()) {
    return null;
  }

  const shortDescription =
    form.shortDescription?.trim() ||
    (form.description ? form.description.slice(0, 500) : null);
  const coordinates = normalizeCoordinates(form.latitude, form.longitude);

  return {
    city_id: form.cityId,
    name: form.name.trim(),
    slug: form.slug.trim(),
    street_id: form.streetId,
    hotel_type_id: form.hotelTypeId,
    full_name: form.fullName.trim() || null,
    description: form.description || null,
    short_description: shortDescription || null,
    food_menu: form.foodMenu ?? null,
    star_rating: form.starRating && form.starRating > 0 ? form.starRating : null,
    address: form.address || null,
    latitude: coordinates.latitude,
    longitude: coordinates.longitude,
    year_built: form.yearBuilt,
    year_renovated: form.yearRenovated,
    floor_count: form.floorCount,
    total_rooms: form.totalRooms,
    check_in_time: form.checkInTime || null,
    check_out_time: form.checkOutTime || null,
    sort_order: form.sortOrder,
    is_hunt: form.isHunt,
    is_active: form.isActive,
    is_published: form.isPublished,
    amenity_ids: form.amenityIds.filter((id) => Number.isFinite(id) && id > 0),
  };
}
