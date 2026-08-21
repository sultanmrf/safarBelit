import type { Blog } from "~~/types/blog";

export interface SelectOption<T = string> {
  label: string;
  value: T;
}

export const BLOG_CATEGORIES: SelectOption[] = [
  { label: "سفر و گردشگری", value: "travel" },
  { label: "راهنمای سفر", value: "guide" },
  { label: "جاذبه‌های گردشگری", value: "attractions" },
  { label: "نکات سفر", value: "tips" },
];


export const STATUS_PUBLISHED: Record<string, string> = {
  published: "منشتر شده",
  draft: "پیش نویس",
};

export const READING_TIME_OPTIONS: SelectOption<number>[] = [
  { label: "۱ دقیقه", value: 1 },
  { label: "۲ دقیقه", value: 2 },
  { label: "۳ دقیقه", value: 3 },
  { label: "۵ دقیقه", value: 5 },
  { label: "۷ دقیقه", value: 7 },
  { label: "۱۰ دقیقه", value: 10 },
  { label: "۱۵ دقیقه", value: 15 },
  { label: "۲۰ دقیقه", value: 20 },
];

export function createDefaultBlog(): Blog {
  return {
    id: 0,
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    author: "",
    category: "travel",
    thumbnail: "",
    readingTime: "5",
    publishedAt: new Date().toISOString(),
    tags: [],
    seo: {
      title: "",
      description: "",
      keywords: [],
      image: "",
    },
    status: "draft"
  };
}
