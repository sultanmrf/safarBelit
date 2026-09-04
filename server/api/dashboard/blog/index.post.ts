import {
  readBlogs,
  writeBlogs,
  generateBlogId,
} from "~~/server/utils/blogs.repository";
import { generateSlug } from "~~/server/utils/hotels.repository";
import type { Blog } from "~~/types/blog";

export default defineEventHandler(async (event) => {
  const body = await readBody<Omit<Blog, "id">>(event);

  if (!body.title?.trim()) {
    throw createError({ statusCode: 422, message: "عنوان مقاله الزامی است" });
  }

  const blogs = await readBlogs();

  const newBlog: Blog = {
    id: generateBlogId(blogs),
    slug: body.slug || generateSlug(body.title),
    publishedAt: new Date().toISOString(),
    tags: [],
    ...body,
  };

  blogs.push(newBlog);
  await writeBlogs(blogs);

  return { success: true, blog: newBlog };
});
