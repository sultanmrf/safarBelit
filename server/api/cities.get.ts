import { citiesMock } from "~~/server/data/cities.mock";

export default defineEventHandler((event) => {
  const hotel = citiesMock;

  return hotel;
});
