export interface HotelType {
  id: number;
  slug: string;
  name: string;
  description?: string;
}

export interface AdminHotelType {
  id: number;
  name: string;
  slug: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface HotelTypesListResponse {
  data: HotelType[];
  message?: string;
}