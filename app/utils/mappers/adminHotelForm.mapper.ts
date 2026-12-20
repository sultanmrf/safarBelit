import type { Amenities } from "~~/types/amenities";
import type {
  AdminHotel,
  AdminHotelFormAmenity,
  AdminHotelFormData,
  HotelPayload,
} from "~~/types/hotel/admin";
import { createDefaultAdminHotelForm } from "~/utils/dashboard/adminHotelFormDefaults";

function mediaUrl(media?: { url: string } | null): string {
  return media?.url ?? "";
}

function mapAmenityToFormItem(amenity: Amenities): AdminHotelFormAmenity {
  return {
    id: amenity.id,
    title: amenity.name,
    icon: mediaUrl(amenity.image),
    type: "hotel",
  };
}

export function mapAdminHotelToFormData(
  admin: AdminHotel,
): AdminHotelFormData {
  const defaults = createDefaultAdminHotelForm();

  return {
    ...defaults,
    id: admin.id,
    citySlug: admin.city?.slug ?? "",
    cityId: admin.city_id,
    hotelTypeSlug: admin.hotel_type?.slug ?? "hotel",
    hotelTypeId: admin.hotel_type_id,
    streetId: admin.street_id,
    name: admin.name,
    slug: admin.slug,
    fullName: admin.full_name,
    description: admin.description ?? "",
    shortDescription: admin.short_description,
    starRating: admin.star_rating ?? 0,
    address: admin.address ?? "",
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
    amenities: (admin.amenities ?? []).map(mapAmenityToFormItem),
    extra: {
      ...defaults.extra,
      thumbnail: mediaUrl(admin.featured_image),
      video: mediaUrl(admin.intro_video),
      videoPoster: mediaUrl(admin.featured_image),
    },
  };
}

export function mapAdminHotelFormToHotelPayload(
  form: AdminHotelFormData,
): HotelPayload | null {
  if (!form.cityId || form.cityId <= 0) {
    return null;
  }

  if (!form.name.trim() || !form.slug.trim()) {
    return null;
  }

  const amenityIds = form.amenities
    .map((item) => item.id)
    .filter((id) => Number.isFinite(id) && id > 0);

  const shortDescription =
    form.shortDescription?.trim() ||
    (form.description ? form.description.slice(0, 500) : null);

  return {
    city_id: form.cityId,
    name: form.name.trim(),
    slug: form.slug.trim(),
    street_id: form.streetId,
    hotel_type_id: form.hotelTypeId,
    full_name: form.fullName,
    description: form.description || null,
    short_description: shortDescription || null,
    star_rating: form.starRating > 0 ? form.starRating : null,
    address: form.address || null,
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
    amenity_ids: amenityIds.length ? amenityIds : undefined,
  };
}