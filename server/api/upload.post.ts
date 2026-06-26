import { createError } from "h3";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { randomUUID } from "crypto";

export default defineEventHandler(async (event) => {
  try {
    const form = await readMultipartFormData(event);

    if (!form) {
      throw createError({
        statusCode: 400,
        message: "فایلی ارسال نشده است",
      });
    }

    const fileData = form.find((item) => item.name === "file");
    const folderData = form.find((item) => item.name === "folder");

    if (!fileData || !fileData.filename) {
      throw createError({
        statusCode: 400,
        message: "فایل نامعتبر است",
      });
    }

    const folder = folderData?.data.toString() || "uploads";
    const ext = fileData.filename.split(".").pop();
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
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      message: error?.message || "خطا در آپلود فایل",
    });
  }
});
