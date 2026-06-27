import { readRooms } from "~~/server/utils/rooms";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const hotelId = query.hotelId ? Number(query.hotelId) : null;

  const rooms = await readRooms();

  if (hotelId) {
    return rooms.filter((room) => room.hotelId === hotelId);
  }

  return rooms;
});
