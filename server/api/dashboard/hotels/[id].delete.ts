import { readHotels, writeHotels } from "~~/server/utils/hotels.repository";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id") || "0");

  if (!id) {
    throw createError({ statusCode: 400, message: "شناسه هتل نامعتبر است" });
  }

  const hotels = await readHotels();
  const index = hotels.findIndex((h) => h.id === id);

  if (index === -1) {
    throw createError({ statusCode: 404, message: "هتل یافت نشد" });
  }

  const filtered = hotels.filter((h) => h.id !== id);
  await writeHotels(filtered);

  return { success: true, message: "هتل با موفقیت حذف شد" };
});
