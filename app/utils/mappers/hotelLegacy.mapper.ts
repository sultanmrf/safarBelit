import type { Amenities } from "~~/types/amenities";
import type { HotelFilters } from "~~/types/filter";
import type {
  HotelDetail,
  HotelListItem,
  HotelsPublicQuery,
} from "~~/types/hotel/public";
import type {
  HotelFacility,
  LegacyHotel,
  HotelDistance,
} from "~~/types/legacy-hotel";

function mediaUrl(
  media?: { url: string } | null,
): string {
  return media?.url ?? "";
}

function mapAmenityToFacility(amenity: Amenities): HotelFacility {
  return {
    id: amenity.id,
    title: amenity.name,
    icon: mediaUrl(amenity.image),
    type: "hotel",
  };
}

export function mapHotelListItemToLegacy(item: HotelListItem): LegacyHotel {
  const displayPrice = item.display_price ?? 0;
  const totalPrice = item.total_price ?? displayPrice;

  return {
    id: item.id,
    title: item.name,
    slug: item.slug,
    thumbnail: mediaUrl(item.featured_image),
    types: item.hotel_type?.slug ?? "",
    gallery: [],
    price: displayPrice,
    discountPrice: totalPrice,
    rating: item.average_rating ?? 0,
    reviewCount: item.reviews_count,
    city: item.city.slug,
    stars: item.star_rating ?? 0,
    description: item.short_description ?? "",
    amenities: [],
    checkInTime: "",
    checkOutTime: "",
    location: item.address
      ? {
          address: item.address,
          latitude: 0,
          longitude: 0,
          distances: [],
        }
      : undefined,
  };
}

export function mapHotelDetailToLegacy(detail: HotelDetail): LegacyHotel {
  const base = mapHotelListItemToLegacy({
    id: detail.id,
    name: detail.name,
    slug: detail.slug,
    city: detail.city ?? {
      id: 0,
      name: "",
      slug: "",
      short_description: null,
    },
    province: detail.province,
    hotel_type: detail.hotel_type,
    star_rating: detail.star_rating,
    address: detail.address,
    short_description: detail.short_description,
    featured_image: detail.featured_image,
    is_hunt: detail.is_hunt,
    average_rating: detail.average_rating,
    reviews_count: 0,
    display_price: null,
    price_basis: null,
    total_price: null,
    room_meal_plan_id: null,
  });

  const distances: HotelDistance[] = (detail.nearby_attractions ?? []).map(
    (attraction) => {
      const usesMeters = attraction.distance_meters !== null;

      return {
        landmark: attraction.name,
        distance:
          attraction.distance_meters ??
          attraction.distance_kilometers ??
          undefined,
        distanceUnit: usesMeters ? "متر" : "کیلومتر",
        time: attraction.walk_minutes ?? attraction.drive_minutes ?? 0,
        timeUnit: "دقیقه",
        transportType:
          attraction.walk_minutes !== null ? "walking" : "car",
      };
    },
  );

  return {
    ...base,
    title: detail.name,
    description: detail.description ?? "",
    thumbnail: mediaUrl(detail.featured_image),
    gallery: (detail.gallery ?? []).map((item) => item.url),
    video: mediaUrl(detail.intro_video),
    videoPoster: mediaUrl(detail.featured_image),
    roomCount: detail.total_rooms ?? undefined,
    floorCount: detail.floor_count ?? undefined,
    checkInTime: detail.check_in_time ?? "",
    checkOutTime: detail.check_out_time ?? "",
    amenities: (detail.amenities ?? []).map(mapAmenityToFacility),
    location: {
      address: detail.address ?? "",
      latitude: 0,
      longitude: 0,
      distances,
    },
    types: detail.hotel_type?.slug ?? base.types,
    price: base.price,
    discountPrice: base.discountPrice,
  };
}

export function mapHotelFiltersToPublicQuery(
  filters: HotelFilters = {},
): HotelsPublicQuery {
  const query: HotelsPublicQuery = {};

  const search = filters.search?.trim();
  if (search) {
    query.q = search;
  }

  if (filters.price_min !== undefined) {
    query.min_price = filters.price_min;
  }

  if (filters.price_max !== undefined) {
    query.max_price = filters.price_max;
  }

  if (filters.starRating?.length === 1) {
    query.star_rating = filters.starRating[0];
  }

  return query;
}

export function applyClientHotelFilters(
  hotels: LegacyHotel[],
  filters: HotelFilters = {},
): LegacyHotel[] {
  let result = hotels;

  if (filters.starRating && filters.starRating.length > 1) {
    result = result.filter((hotel) =>
      filters.starRating!.includes(hotel.stars),
    );
  }

  if (filters.types?.length) {
    result = result.filter((hotel) =>
      filters.types!.includes(hotel.types),
    );
  }

  if (filters.bedCount?.length) {
    result = result.filter(() => true);
  }

  return result;
}

export function readApiErrorMessage(error: unknown): string {
  if (!error) {
    return "خطای ناشناخته";
  }

  if (typeof error === "string") {
    return error;
  }

  if (typeof error === "object") {
    const record = error as {
      message?: string;
      errors?: Record<string, string[]>;
    };

    if (record.message) {
      return record.message;
    }

    if (record.errors) {
      const firstKey = Object.keys(record.errors)[0];
      const firstMessage = firstKey
        ? record.errors[firstKey]?.[0]
        : undefined;
      if (firstMessage) {
        return firstMessage;
      }
    }
  }

  return "خطا در ارتباط با سرور";
}