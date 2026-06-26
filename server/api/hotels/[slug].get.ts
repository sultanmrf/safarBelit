import hotelsMock from "~~/data/hotels.data.json";

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, "slug");
  const hotel = hotelsMock.find((h) => h.slug === slug);

  if (!hotel) {
    throw createError({ statusCode: 404, statusMessage: "هتل یافت نشد" });
  }

  return hotel;
});
