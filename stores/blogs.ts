import { defineStore } from "pinia"
import type { Blog } from "~~/types/blog"

export const useBlogsStore = defineStore("blogs", () => {
  const blogs = ref<Blog[]>([])
  const selected = ref<Blog | null>(null)
  const pending = ref(false)
  const error = ref<string | null>(null)

  const setBlogs = (data: Blog[]) => (blogs.value = data)
  const setSelected = (data: Blog | null) => (selected.value = data)

  return {
    blogs,
    selected,
    pending,
    error,
    setBlogs,
    setSelected,
  }
})
