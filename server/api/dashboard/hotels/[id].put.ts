import { readHotels, writeHotels } from "~~/server/utils/hotels.repository";
import type { Hotel } from "~~/types/hotel";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id") || "0");

  if (!id) {
    throw createError({ statusCode: 400, message: "شناسه هتل نامعتبر است" });
  }

  const body = await readBody<Partial<Hotel>>(event);
  const hotels = await readHotels();
  const index = hotels.findIndex((h) => h.id === id);

  if (index === -1) {
    throw createError({ statusCode: 404, message: "هتل یافت نشد" });
  }

  hotels[index] = {
    ...hotels[index],
    ...body,
    id,
    createdAt: hotels[index].createdAt,
  };

  await writeHotels(hotels);

  return { success: true, hotel: hotels[index] };
});
