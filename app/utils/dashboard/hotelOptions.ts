import type { HotelFoodMenuType } from "~~/types/hotel/shared";

export interface SelectOption<T = string> {
  label: string;
  value: T;
}

export const HOTEL_FOOD_MENU_OPTIONS: SelectOption<HotelFoodMenuType>[] = [
  { label: "بدون غذا", value: "بدون غذا" },
  { label: "صبحانه", value: "صبحانه" },
  { label: "سلف سرویس", value: "سلف سرویس" },
  { label: "بوفه", value: "بوفه" },
];

export function isHotelFoodMenuType(value: unknown): value is HotelFoodMenuType {
  return HOTEL_FOOD_MENU_OPTIONS.some((option) => option.value === value);
}

export const HOTEL_STARS: SelectOption<number>[] = [
  { label: "بدون ستاره", value: 0 },
  { label: "۱ ستاره", value: 1 },
  { label: "۲ ستاره", value: 2 },
  { label: "۳ ستاره", value: 3 },
  { label: "۴ ستاره", value: 4 },
  { label: "۵ ستاره", value: 5 },
];
