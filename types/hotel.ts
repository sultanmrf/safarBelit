import type { BaseEntity } from "~~/types/base";

export interface HotelFacility {
  id: number;
  title: string;
  icon: string;
  type: "hotel" | "room";
}

export interface Hotel extends BaseEntity {
  id: number;
  city: string;
  address: string;
  stars: number;
  amenities: HotelFacility[];
  checkInTime: string;
  checkOutTime: string;
  latitude?: number;
  longitude?: number;
  description?: string;
  isAvailable?: boolean;
}
