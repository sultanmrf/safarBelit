import { readFile, writeFile, mkdir } from "fs/promises"
import path, { dirname } from "path"
import type { Blog } from "~~/types/blog"

const DATA_PATH = path.join(process.cwd(), "data", "blogs.data.json")
console.log(DATA_PATH);
export async function readBlogs(): Promise<Blog[]> {
  try {
    const content = await readFile(DATA_PATH, "utf-8")
    return JSON.parse(content) as Blog[]
  } catch {
    return []
  }
}

export async function writeBlogs(blogs: Blog[]): Promise<void> {
  await mkdir(dirname(DATA_PATH), { recursive: true })
  await writeFile(DATA_PATH, JSON.stringify(blogs, null, 2), "utf-8")
}

export function generateBlogId(blogs: Blog[]): number {
  return blogs.length > 0 ? Math.max(...blogs.map((b) => b.id)) + 1 : 1
}
