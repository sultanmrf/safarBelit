import type { Blog, BlogFilters } from "~~/types/blog";

export const useBlogRepository = () => {
  const getAll = (filters: BlogFilters = {}) => {
    return useAPIFetch<Blog[]>(`/blog`, {
      params: filters,
      key: `blog`,
      showLoading: false,
    });
  };

  const getBySlug = (slug: string) => {
    return useAPIFetch<Blog[]>(`/blog/${slug}`, {
      key: `blog-${slug}`,
      showLoading: false,
    });
  };

  return { getAll, getBySlug };
};
