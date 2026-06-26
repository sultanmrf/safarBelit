import {
  readHotels,
  writeHotels,
  generateId,
  generateSlug,
} from "~~/server/utils/hotels.repository";
import type { Hotel } from "~~/types/hotel";

export default defineEventHandler(async (event) => {
  const body = await readBody<Omit<Hotel, "id" | "slug" | "createdAt">>(event);

  if (!body.title?.trim()) {
    throw createError({ statusCode: 422, message: "عنوان هتل الزامی است" });
  }

  const hotels = await readHotels();

  const newHotel: Hotel = {
    id: generateId(hotels),
    slug: generateSlug(body.title),
    createdAt: new Date().toISOString(),
    ...body,
  };

  hotels.push(newHotel);
  await writeHotels(hotels);

  return { success: true, hotel: newHotel };
});
