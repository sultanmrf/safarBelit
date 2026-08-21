import type { Blog } from "~~/types/blog";
import { createDefaultBlog } from "~/utils/dashboard/blogOptions";
import { generateSlug } from "~/utils/hotel";

export function useBlogForm(blogGetter: () => Blog | null | undefined) {
  const formData = ref<Blog>(createDefaultBlog());
  const isSubmitting = ref(false);

  watch(
    blogGetter,
    (blog) => {
      formData.value = blog
        ? { ...createDefaultBlog(), ...blog }
        : createDefaultBlog();
    },
    { immediate: true },
  );

  watch(
    () => formData.value.title,
    (title) => {
      if (title && !formData.value.slug) {
        formData.value.slug = generateSlug(title);
      }
    },
  );

  const buildPayload = (): Omit<Blog, "id"> => {
    if (!formData.value.slug) {
      formData.value.slug = generateSlug(formData.value.title);
    }
    const { id: _, ...rest } = formData.value;
    return rest;
  };

  return { formData, isSubmitting, buildPayload };
}
