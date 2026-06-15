import type { BaseEntity } from "~~/types/base";

export interface Hotel extends BaseEntity {
  id: number;
  city: string;
  address: string;
  stars: number;
  amenities: string[];
  checkInTime: string;
  checkOutTime: string;
  latitude?: number;
  longitude?: number;
  description?: string;
  isAvailable?: boolean;
}
