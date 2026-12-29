import type { AdminHotelFormData } from "~~/types/hotel/admin";

export function createDefaultAdminHotelForm(): AdminHotelFormData {
  return {
    cityId: undefined,
    hotelTypeId: undefined,
    streetId: undefined,
    name: "",
    slug: "",
    fullName: "",
    description: "",
    shortDescription: "",
    foodMenu: undefined,
    starRating: undefined,
    address: "",
    latitude: null,
    longitude: null,
    yearBuilt: null,
    yearRenovated: null,
    floorCount: null,
    totalRooms: null,
    checkInTime: "14:00",
    checkOutTime: "12:00",
    sortOrder: 0,
    isHunt: false,
    isActive: true,
    isPublished: true,
    amenities: [],
    amenityIds: [],
    featuredImageUrl: null,
    introVideoUrl: null,
    introVideoPosterUrl: null,
  };
}
