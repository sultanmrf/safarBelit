export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  category?: BlogCategory;
  thumbnail: string;
  readingTime: string;
  tags: string[];
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
    image?: string;
  };
  status: StatusPublished;
  publishedAt: string;
  createAt: string;
  updaterAt: string;
}

export interface BlogFilters {
  search?: string;
  category?: string;
  tag?: string;
  limit?: number;
}

export interface BlogCategory {
  id: number | string;
  title: string;
  slug: string;
}


export type StatusPublished = "published" | "draft";

export const BLOG_CATEGORY_LABELS: Record<string, string> = {
  travel: "سفر و گردشگری",
  guide: "راهنمای سفر",
  attractions: "جاذبه‌های گردشگری",
  tips: "نکات سفر",
};
