import type { Blog, BlogFilters } from "~~/types/blog"

export const useBlogRepository = () => {
  const api = useApi()

  const getAll = (filters: BlogFilters = {}) =>
    api.get<Blog[]>("/blogs", { params: filters, showLoading: false })

  const getBySlug = (slug: string) =>
    api.get<Blog>(`/blogs/${slug}`, { showLoading: false })

  return { getAll, getBySlug }
}
