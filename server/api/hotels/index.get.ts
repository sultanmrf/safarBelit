/* این ایمپوت برای خواندن فایل جیسون فیک بعدا باید عوض بشه  */
import { readHotels } from "~~/server/utils/hotels.repository";
import { readRooms } from "~~/server/utils/rooms";
import type { LegacyHotel } from "~~/types/legacy-hotel";

const toStr = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const toNum = (v: unknown) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};
const toNumArray = (v: unknown): number[] => {
  if (Array.isArray(v)) return v.map(Number).filter(Number.isFinite);
  if (typeof v === "string")
    return v
      .split(",")
      .map((x) => Number(x.trim()))
      .filter(Number.isFinite);
  return [];
};

export default defineEventHandler(async (event) => {
  const q = getQuery(event);

  const search = toStr(q.search);
  const priceMin = toNum(q.price_min);
  const priceMax = toNum(q.price_max);
  const starRating = toNumArray(q.starRating);
  const bedCount = toNumArray(q.bedCount);

  let result: LegacyHotel[] = await readHotels();

  if (search) {
    const s = search.toLowerCase();
    result = result.filter((h) =>
      [h.title, h.location?.address, h.city].some((x) =>
        x.toLowerCase().includes(s),
      ),
    );
  }

  if (starRating.length) {
    result = result.filter((h) => starRating.includes(h.stars));
  }

  if (bedCount.length) {
    const selected = bedCount[0];
    const rooms = await readRooms();
    const hotelIds = new Set(
      rooms
        .filter((room) =>
          selected === 5 ? room.bedCount >= 5 : room.bedCount === selected,
        )
        .map((room) => room.hotelId),
    );
    result = result.filter((h) => hotelIds.has(h.id));
  }

  if (typeof priceMin === "number") {
    result = result.filter((h) => h.price >= priceMin);
  }

  if (typeof priceMax === "number") {
    result = result.filter((h) => h.price <= priceMax);
  }

  return result;
});
