import { storeToRefs } from "pinia";
import { useBlogsStore } from "~~/stores/blogs";
import { useBlogRepository } from "~~/repositories/blog.repository";
import type { BlogFilters } from "~~/types/blog";

export const useBlogs = () => {
  const store = useBlogsStore();
  const repo = useBlogRepository();
  const loader = useDelayedLoader(100);

  const { blogs, selected, error } = storeToRefs(store);

  const fetchBlogs = async (filters: BlogFilters = {}) => {
    store.error = null;

    const { data, error: fetchError } = await repo.getAll(filters);
    debugger;

    if (fetchError.value) {
      store.setBlogs([]);
      store.error = fetchError.value.message ?? "خطا در دریافت لیست مقالات";

      return;
    }

    store.setBlogs(data.value ?? []);
    
  };

  const fetchBlogBySlug = async (slug: string) => {
    store.error = null;

    const { data, error: fetchError } = await repo.getBySlug(slug);

    if (fetchError.value) {
      store.setSelected(null);
      store.error = fetchError.value.message ?? "خطا در دریافت اطلاعات مقاله";

      return;
    }

    store.setSelected(data.value ?? []);
  };

  const clearSelectedBlog = () => {
    store.setSelected(null);
  };

  return {
    blogs,
    selectedBlog: selected,
    pending: loader.pending,
    error,
    fetchBlogs,
    fetchBlogBySlug,
    clearSelectedBlog,
  };
};
