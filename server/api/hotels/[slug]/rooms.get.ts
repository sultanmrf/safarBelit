import hotelsMock from "~~/data/hotels.data.json";
import { roomsMock } from "~~/server/data/rooms.mock";

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, "slug");

  const hotel = hotelsMock.find((h) => h.slug === slug);
  if (!hotel) {
    throw createError({ statusCode: 404, statusMessage: "اتاق یافت نشد" });
  }

  const rooms = roomsMock.filter((r) => r.hotelId === hotel.id);
  return rooms;
});
