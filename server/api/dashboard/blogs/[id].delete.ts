import { readBlogs, writeBlogs } from "~~/server/utils/blogs.repository";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id") || "0");

  if (!id) {
    throw createError({ statusCode: 400, message: "شناسه مقاله نامعتبر است" });
  }

  const blogs = await readBlogs();
  const index = blogs.findIndex((b) => b.id === id);

  if (index === -1) {
    throw createError({ statusCode: 404, message: "مقاله یافت نشد" });
  }

  const filtered = blogs.filter((b) => b.id !== id);
  await writeBlogs(filtered);

  return { success: true, message: "مقاله با موفقیت حذف شد" };
});
