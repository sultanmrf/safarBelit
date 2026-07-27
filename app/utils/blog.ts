import { BLOG_CATEGORY_LABELS } from "~~/types/blog"

export const formatBlogDate = (date: string) => {
  return new Date(date).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export const getBlogCategoryLabel = (category: string) => {
  return BLOG_CATEGORY_LABELS[category] ?? category
}

export const getBlogLink = (slug: string) => `/blogs/${slug}`

export const splitBlogContent = (content: string) => {
  return content
    .split("\n\n")
    .map((p) => p.trim())
    .filter(Boolean)
}
