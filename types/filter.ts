export type HotelSortType = "default" | "price_asc" | "price_desc";

export interface HotelFilters {
  sort?: HotelSortType;
  price_min?: number;
  price_max?: number;
  search?: string;
  types?: string[];
  starRating?: number[];
  bedCount?: number[];
}
