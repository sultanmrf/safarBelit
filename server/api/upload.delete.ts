import { createError, H3Error, sendRedirect } from "h3";
import { writeFile, mkdir, unlink, stat } from "fs/promises"; // unlink و stat را اضافه کردیم
import { join } from "path";
import { randomUUID } from "crypto";

const ALLOWED_FOLDERS = ["videos", "posters", "images", "hotels"] as const;
type AllowedFolder = (typeof ALLOWED_FOLDERS)[number];

const ALLOWED_MIME_TYPES: Record<AllowedFolder, string[]> = {
  videos: ["video/mp4", "video/webm", "video/ogg"],
  posters: ["image/jpeg", "image/png", "image/webp"],
  images: ["image/jpeg", "image/png", "image/webp"],
  hotels: ["image/jpeg", "image/png", "image/webp"],
};

const MAX_FILE_SIZE: Record<AllowedFolder, number> = {
  videos: 100 * 1024 * 1024,
  posters: 5 * 1024 * 1024,
  images: 5 * 1024 * 1024,
  hotels: 5 * 1024 * 1024,
};

export default defineEventHandler(async (event) => {
  try {
   

      const body = await readBody(event); 
      const fileUrl = body?.url; 

      if (!fileUrl || typeof fileUrl !== "string") {
        throw createError({ statusCode: 400, message: "مسیر فایل برای حذف مشخص نشده است." });
      }

      // استخراج اطلاعات folder و filename از url
      // مثال url: "/uploads/images/uuid.jpg"
      const parts = fileUrl.split("/");
      if (parts.length < 3 || parts[0] !== "" || parts[1] !== "uploads") {
         throw createError({ statusCode: 400, message: "فرمت URL فایل نامعتبر است." });
      }

      const folder = parts[2] as AllowedFolder;
      const filename = parts.slice(3).join("/"); // در صورت پیچیدگی نام فایل

      if (!ALLOWED_FOLDERS.includes(folder)) {
        throw createError({ statusCode: 400, message: "پوشه نامعتبر برای حذف فایل." });
      }

      const filepath = join(process.cwd(), "public", "uploads", folder, filename);

      // بررسی وجود فایل قبل از حذف (اختیاری اما توصیه می‌شود)
      try {
        await stat(filepath); // اگر فایل وجود نداشته باشد، stat خطا می‌دهد
      } catch (fileError: any) {
        if (fileError.code === 'ENOENT') {
          throw createError({ statusCode: 404, message: "فایل مورد نظر یافت نشد." });
        }
        throw fileError; // خطاهای دیگر
      }

      // حذف فایل
      await unlink(filepath);

      return {
        message: `فایل ${fileUrl} با موفقیت حذف شد.`,
        deletedUrl: fileUrl // برای اطمینان به کاربر URL حذف شده را برمی‌گردانیم
      };

   

  } catch (error: unknown) {
    if (error instanceof H3Error) throw error;

    // خطای عمومی برای موارد دیگر
    const statusCode = error instanceof Error && (error as any).statusCode ? (error as any).statusCode : 500;
    const message = error instanceof Error ? error.message : "خطا در پردازش درخواست";

    throw createError({
      statusCode: statusCode,
      message: message,
    });
  }
});
