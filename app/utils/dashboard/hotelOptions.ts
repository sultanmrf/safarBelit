export interface SelectOption<T = string> {
  label: string;
  value: T;
}

export const HOTEL_STARS: SelectOption<number>[] = [
  { label: "بدون ستاره", value: 0 },
  { label: "۱ ستاره", value: 1 },
  { label: "۲ ستاره", value: 2 },
  { label: "۳ ستاره", value: 3 },
  { label: "۴ ستاره", value: 4 },
  { label: "۵ ستاره", value: 5 },
];
