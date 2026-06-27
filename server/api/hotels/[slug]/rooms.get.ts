import hotelsData from "~~/data/hotels.data.json";
import { readRooms } from "~~/server/utils/rooms";

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug");

  const hotel = hotelsData.find((h) => h.slug === slug);
  if (!hotel) {
    throw createError({ statusCode: 404, statusMessage: "هتل یافت نشد" });
  }

  const allRooms = await readRooms();
  const rooms = allRooms.filter((r) => r.hotelId === hotel.id);
  return rooms;
});
