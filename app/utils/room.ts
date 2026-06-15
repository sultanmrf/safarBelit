import type { Room } from "~~/types/room";

export function getRoomPrice(room: Room): number {
  return room.discountedPrice ?? room.price;
}

export function getDiscountPercent(room: Room): number | null {
  if (!room.discountedPrice) return null;
  return Math.round(
    ((room.price - room.discountedPrice) / room.price) * 100
  );
}
