export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  category?: ArticleCategory;
  thumbnail: string;
  readingTime: number;
  publishedAt: string;
  tags: string[];
  featured?: boolean;
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
    image?: string;
  };
}

export interface BlogFilters {
  search?: string;
  category?: string;
  tag?: string;
  featured?: boolean;
  limit?: number;
}

export interface ArticleCategory {
  id: number | string;
  title: string;
  slug: string;
}

export const BLOG_CATEGORY_LABELS: Record<string, string> = {
  travel: "سفر و گردشگری",
  guide: "راهنمای سفر",
  attractions: "جاذبه‌های گردشگری",
  tips: "نکات سفر",
};
