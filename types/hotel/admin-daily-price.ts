export interface DailyPriceRange {
  from: string;
  to: string;
}

export interface DailyPriceBulkRange extends DailyPriceRange {
  weekdays?: number[];
}

export interface AdminDailyPrice {
  id: number | null;
  date: string;
  original_price: number | null;
  final_price: number | null;
  discount_percent: number | null;
  extra_person_price: number | null;
  child_prices: unknown[];
}

export interface DailyPricePayload {
  original_price?: number;
  final_price?: number;
  extra_person_price?: number | null;
}

export interface DailyPriceFormValues {
  original_price: number;
  final_price: number;
  extra_person_price: number | null;
  change_extra_person_price: boolean;
}

export interface DailyPricesResponse {
  data: AdminDailyPrice[];
  message: string;
}

export interface DailyPriceResponse {
  data: AdminDailyPrice;
  message: string;
}

export interface DailyPriceDeleteResponse {
  data: { deleted: boolean };
  message: string;
}

export interface DailyPricesBulkDeleteResponse {
  data: { deleted_days: number };
  message: string;
}
