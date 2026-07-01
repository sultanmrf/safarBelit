//

import { promises as fs } from "fs";
import path from "path";

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug");

  try {
    const hotelsFilePath = path.join(process.cwd(), "data", "hotels.data.json");
    const hotelsData = await fs.readFile(hotelsFilePath, "utf-8");
    const hotels = JSON.parse(hotelsData);

    const hotel = hotels.find((h: any) => h.slug === slug);

    if (!hotel) {
      throw createError({
        statusCode: 404,
        statusMessage: "هتل مورد نظر یافت نشد تا اتاق‌های آن دریافت شود",
      });
    }

    // ۲. خواندن فایل اتاق‌ها (با فرض وجود فایل rooms.data.json)
    const roomsFilePath = path.join(process.cwd(), "data", "rooms.data.json");
    const roomsData = await fs.readFile(roomsFilePath, "utf-8");
    const allRooms = JSON.parse(roomsData);

    // ۳. فیلتر کردن اتاق‌ها بر اساس شناسه‌ای که ارتباط بین هتل و اتاق را مشخص می‌کند (مثلاً hotelId یا hotelSlug)
    // مطمئن شوید در دیتای اتاق‌ها فیلدی مانند hotelSlug یا hotelId برای ارتباط وجود دارد
    const hotelRooms = allRooms.filter(
      (room: any) => room.hotelSlug === slug || room.hotelId === hotel.id,
    );

    return hotelRooms;
  } catch (error: any) {
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || "خطا در دریافت اطلاعات اتاق‌ها",
    });
  }
});
