import {
  readHotels,
  writeHotels,
  generateId,
  generateSlug,
} from "~~/server/utils/hotels.repository";
import type { LegacyHotel } from "~~/types/legacy-hotel";

export default defineEventHandler(async (event) => {
  const body = await readBody<Omit<LegacyHotel, "id" | "slug">>(event);

  if (!body.title?.trim()) {
    throw createError({ statusCode: 422, message: "عنوان هتل الزامی است" });
  }

  const hotels = await readHotels();

  const newHotel: LegacyHotel = {
    id: generateId(hotels),
    slug: generateSlug(body.title),
    ...body,
  };

  hotels.push(newHotel);
  await writeHotels(hotels);

  return { success: true, hotel: newHotel };
});
