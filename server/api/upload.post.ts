import { createError, H3Error } from "h3";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { randomUUID } from "crypto";

const ALLOWED_FOLDERS = ["uploads/videos", "uploads/posters"] as const;
type AllowedFolder = (typeof ALLOWED_FOLDERS)[number];

const ALLOWED_MIME_TYPES: Record<AllowedFolder, string[]> = {
  "uploads/videos": ["video/mp4", "video/webm", "video/ogg"],
  "uploads/posters": ["image/jpeg", "image/png", "image/webp"],
};

export default defineEventHandler(async (event) => {
  try {
    const form = await readMultipartFormData(event);

    if (!form) {
      throw createError({ statusCode: 400, message: "فایلی ارسال نشده است" });
    }

    const fileData = form.find((item) => item.name === "file");
    const folderData = form.find((item) => item.name === "folder");

    if (!fileData || !fileData.filename) {
      throw createError({ statusCode: 400, message: "فایل نامعتبر است" });
    }

    const folder = (folderData?.data.toString() ?? "") as AllowedFolder;

    if (!ALLOWED_FOLDERS.includes(folder)) {
      throw createError({ statusCode: 400, message: "پوشه نامعتبر است" });
    }

    const mimeType = fileData.type ?? "";
    if (!ALLOWED_MIME_TYPES[folder].includes(mimeType)) {
      throw createError({
        statusCode: 400,
        message: "نوع فایل پشتیبانی نمی‌شود",
      });
    }

    const ext = fileData.filename.split(".").pop()?.toLowerCase();
    if (!ext) {
      throw createError({ statusCode: 400, message: "فرمت فایل نامعتبر است" });
    }

    const filename = `${randomUUID()}.${ext}`;
    const uploadDir = join(process.cwd(), "public", folder);
    await mkdir(uploadDir, { recursive: true });

    const filepath = join(uploadDir, filename);
    await writeFile(filepath, fileData.data);

    return {
      url: `/${folder}/${filename}`,
      name: fileData.filename,
      size: fileData.data.length,
    };
  } catch (error: unknown) {
    if (error instanceof H3Error) throw error;

    throw createError({
      statusCode: 500,
      message: error instanceof Error ? error.message : "خطا در آپلود فایل",
    });
  }
});
