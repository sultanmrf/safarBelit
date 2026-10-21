import type { BaseEntity } from "~~/types/base";

export type TransportType = "walking" | "car" | "public_transport" | "taxi";

export interface Hotel extends BaseEntity {
  city: string;
  stars: number;
  amenities: HotelFacility[];
  checkInTime: string;
  checkOutTime: string;
  description?: string;
  isAvailable?: boolean;
  location?: HotelLocation;
  foodMenuType?: FoodMenuType;
  roomCount?: number;
  floorCount?: number;
  video?: string;
  videoPoster?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type FoodMenuType = "انتخابی" | "سلف سرویس" | "بوفه" | "صبحانه" | "بدون غذا";

export interface HotelFacility {
  id: number;
  title: string;
  icon: string;
  type: "hotel" | "room";
}

export interface HotelDistance {
  landmark: string;
  distance?: number;
  distanceUnit?: "متر" | "کیلومتر";
  time: number;
  timeUnit?: "دقیقه";
  transportType: TransportType;
}

export interface HotelLocation {
  address: string;
  latitude: number;
  longitude: number;
  mapImageUrl?: string;
  mapLink?: string;
  distances: HotelDistance[];
}