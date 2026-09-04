import { readBlogs } from "~~/server/utils/blogs.repository";
import type { Blog } from "~~/types/blog";

const toStr = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export default defineEventHandler(async (event) => {
  const q = getQuery(event);

  const search = toStr(q.search);
  const category = toStr(q.category);

  let result: Blog[] = await readBlogs();

  if (search) {
    const s = search.toLowerCase();
    result = result.filter((b) =>
      [b.title, b.slug, b.author, b.excerpt].some((x) =>
        x?.toLowerCase().includes(s),
      ),
    );
  }

  if (category) {
    result = result.filter((b) => b.category === category);
  }

  result = result.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  return result;
});
