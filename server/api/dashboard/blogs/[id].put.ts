import { readBlogs, writeBlogs } from "~~/server/utils/blogs.repository";
import type { Blog } from "~~/types/blog";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id") || "0");

  if (!id) {
    throw createError({ statusCode: 400, message: "شناسه مقاله نامعتبر است" });
  }

  const body = await readBody<Partial<Blog>>(event);
  const blogs = await readBlogs();
  const index = blogs.findIndex((b) => b.id === id);

  if (index === -1) {
    throw createError({ statusCode: 404, message: "مقاله یافت نشد" });
  }

  blogs[index] = {
    ...blogs[index],
    ...body,
    id,
  };

  await writeBlogs(blogs);

  return { success: true, blog: blogs[index] };
});
