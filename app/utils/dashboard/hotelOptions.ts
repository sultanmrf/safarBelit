import type { LegacyHotel } from "~~/types/legacy-hotel";

export interface SelectOption<T = string> {
  label: string;
  value: T;
}

export const HOTEL_TYPES: SelectOption[] = [
  { label: "هتل", value: "hotel" },
  { label: "هتل آپارتمان", value: "hotel-apartment" },
  { label: "سوئیت آپارتمان", value: "hotel-suit" },
  { label: "ویلا باغ", value: "hotel-bagh" },
];

export const FOOD_MENU_TYPES: SelectOption[] = [
    { label: "بدون غذا", value: "بدون غذا" },
  { label: "انتخابی", value: "انتخابی" },
  { label: "سلف سرویس", value: "سلف سرویس" },
  { label: "بوفه", value: "بوفه" },
  { label: "صبحانه", value: "صبحانه" },
];

export const HOTEL_CITIES: SelectOption[] = [
  { label: "تهران", value: "tehran" },
  { label: "مشهد", value: "mashhad" },
  { label: "اصفهان", value: "isfahan" },
  { label: "شیراز", value: "shiraz" },
  { label: "کیش", value: "kish" },
];

export const HOTEL_STARS: SelectOption<number>[] = [
  { label: "بدون ستاره", value: 0 },
  { label: "۱ ستاره", value: 1 },
  { label: "۲ ستاره", value: 2 },
  { label: "۳ ستاره", value: 3 },
  { label: "۴ ستاره", value: 4 },
  { label: "۵ ستاره", value: 5 },
];

export const AMENITY_TYPES: SelectOption[] = [
  { label: "هتل", value: "hotel" },
  { label: "اتاق", value: "room" },
];

export const TRANSPORT_TYPES: SelectOption[] = [
  { label: "پیاده", value: "walking" },
  { label: "ماشین", value: "car" },
  { label: "تاکسی", value: "taxi" },
  { label: "مترو", value: "metro" },
  { label: "اتوبوس", value: "bus" },
];

export const DISTANCE_UNITS: SelectOption[] = [
  { label: "متر", value: "متر" },
  { label: "کیلومتر", value: "کیلومتر" },
];

export const TIME_UNITS: SelectOption[] = [{ label: "دقیقه", value: "دقیقه" }];

export function createDefaultHotel(): LegacyHotel {
  return {
    title: "",
    slug: "",
    description: "",
    thumbnail: "",
    types: "hotel",
    gallery: [],
    price: 0,
    discountPrice: 0,
    discountPercentage: 0,
    rating: 5,
    reviewCount: 0,
    city: "",
    stars: 3,
    foodMenuType: "انتخابی",
    roomCount: 1,
    floorCount: 1,
    amenities: [],
    checkInTime: "14:00",
    checkOutTime: "12:00",
    video: "",
    videoPoster: "",
    isAvailable: true,
    location: {
      address: "",
      latitude: 0,
      longitude: 0,
      mapLink: "",
      distances: [],
    },
  };
}
