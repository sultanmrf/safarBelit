// import hotelsMock from "~~/data/hotels.data.json";

// export default defineEventHandler((event) => {
//   const slug = getRouterParam(event, "slug");

//   const hotel = hotelsMock.find((h) => h.slug === slug);

//   debugger;
//   if (!hotel) {
//     throw createError({ statusCode: 404, statusMessage: "هتل یافت نشد" });
//   }

//   return hotel;
// });

import { promises as fs } from "fs";
import path from "path";

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug");

  try {
    // پیدا کردن مسیر دقیق فایل در محیط سرور و لوکال
    // در ناتس 3 بهتر است از process.cwd() استفاده کنیم
    const filePath = path.join(process.cwd(), "data", "hotels.data.json");

    // خواندن محتوای فایل به صورت رشته
    const fileContent = await fs.readFile(filePath, "utf-8");

    // تبدیل رشته به آرایه اشیاء
    const hotels = JSON.parse(fileContent);

    // جستجو بر اساس اسلاگ
    const hotel = hotels.find((h: any) => h.slug === slug);

    if (!hotel) {
      throw createError({
        statusCode: 404,
        statusMessage: "هتل مورد نظر یافت نشد",
      });
    }

    return hotel;
  } catch (error: any) {
    // مدیریت خطاهای احتمالی سیستم فایل
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || "خطا در خواندن اطلاعات سرور",
    });
  }
});
