import { readBlogs } from "~~/server/utils/blogs.repository"

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug")

  if (!slug) {
    throw createError({
      statusCode: 400,
      statusMessage: "اسلاگ مقاله ارسال نشده است",
    })
  }

  const blogs = await readBlogs()
  const blog = blogs.find((b) => b.slug === slug)

  if (!blog) {
    throw createError({
      statusCode: 404,
      statusMessage: "مقاله مورد نظر یافت نشد",
    })
  }

  return blog
})
