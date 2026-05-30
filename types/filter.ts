export type HotelSortType = "default" | "less_price" | "big_price";

export interface HotelFilters {
  sort?: HotelSortType;
  price_min?: number;
  price_max?: number;
  search?: string;
  starRating?: number[]; 
}