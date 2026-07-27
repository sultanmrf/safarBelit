import type { Blog } from "~~/types/blog"
import type { BlogFilters } from "~~/types/blog"

export const useBlogRepository = () => {
  const api = useApi()

  const getAll = (filters: BlogFilters = {}) =>
    api.get<Blog[]>("/blogs", { params: filters, showLoading: false })

  const getBySlug = (slug: string) =>
    api.get<Blog>(`/blogs/${slug}`, { showLoading: false })

  const getFeatured = (limit = 4) =>
    api.get<Blog[]>("/blogs", {
      params: { featured: true, limit },
      showLoading: false,
    })

  return { getAll, getBySlug, getFeatured }
}
