import { readBlogs } from "~~/server/utils/blogs.repository"
import type { Blog } from "~~/types/blog"

const toStr = (v: unknown) => (typeof v === "string" ? v.trim() : "")
const toBool = (v: unknown) => v === "true" || v === true
const toNum = (v: unknown) => {
  const n = Number(v)
  return Number.isFinite(n) ? n : undefined
}

export default defineEventHandler(async (event) => {
  const q = getQuery(event)

  const search = toStr(q.search)
  const category = toStr(q.category)
  const tag = toStr(q.tag)
  const featured = q.featured !== undefined ? toBool(q.featured) : undefined
  const limit = toNum(q.limit)

  let result: Blog[] = await readBlogs()

  if (search) {
    const s = search.toLowerCase()
    result = result.filter((b) =>
      [b.title, b.excerpt, b.author, b.category, ...(b.tags ?? [])].some((x) =>
        x.toLowerCase().includes(s),
      ),
    )
  }

  if (category) {
    result = result.filter((b) => b.category === category)
  }

  if (tag) {
    result = result.filter((b) => b.tags?.includes(tag))
  }

  if (featured === true) {
    result = result.filter((b) => b.featured)
  }

  result = result.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  )

  if (typeof limit === "number" && limit > 0) {
    result = result.slice(0, limit)
  }

  return result
})
