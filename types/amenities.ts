export interface AmenityCategory {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
}

export interface Amenities {
  id: number;
  name: string;
  slug: string;
  category: AmenityCategory;
}

export interface AmenitiesPayload {
  amenity_category_id: number;
  name: string;
  slug: string;
  is_active: boolean;
}