import { storeToRefs } from "pinia"
import { useBlogsStore } from "~~/stores/blogs"
import { useBlogRepository } from "~~/repositories/blog.repository"
import type { BlogFilters } from "~~/types/blog"

export const useBlogs = () => {
  const store = useBlogsStore()
  const repo = useBlogRepository()
  const loader = useDelayedLoader(100)

  const { blogs, selected, error } = storeToRefs(store)

  const fetchBlogs = async (filters: BlogFilters = {}) => {
    store.error = null

    try {
      const data = await loader.run(() => repo.getAll(filters))

      if (data) {
        store.setBlogs(data)
      }
    } catch (err: any) {
      store.setBlogs([])
      store.error = err?.message ?? "خطا در دریافت لیست مقالات"
    }
  }

  const fetchBlogBySlug = async (slug: string) => {
    store.error = null

    try {
      const data = await loader.run(() => repo.getBySlug(slug))

      if (data) {
        store.setSelected(data)
      }
    } catch (err: any) {
      store.setSelected(null)
      store.error = err?.message ?? "خطا در دریافت اطلاعات مقاله"
    }
  }

  const fetchFeaturedBlogs = async (limit = 4) => {
    store.error = null

    try {
      const data = await loader.run(() => repo.getFeatured(limit))

      if (data) {
        store.setBlogs(data)
      }
    } catch (err: any) {
      store.setBlogs([])
      store.error = err?.message ?? "خطا در دریافت مقالات"
    }
  }

  const clearSelectedBlog = () => {
    store.setSelected(null)
  }

  return {
    blogs,
    selectedBlog: selected,
    pending: loader.pending,
    error,
    fetchBlogs,
    fetchBlogBySlug,
    fetchFeaturedBlogs,
    clearSelectedBlog,
  }
}
