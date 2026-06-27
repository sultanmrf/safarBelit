// server/api/dashboard/rooms/index.post.ts
import { createRoom } from "~~/server/utils/rooms";
import type { Room } from "~~/types/room";

export default defineEventHandler(async (event) => {
  const body = await readBody<Omit<Room, "id">>(event);

  if (!body.title || !body.hotelId || !body.type) {
    throw createError({
      statusCode: 400,
      message: "فیلدهای الزامی ناقص است",
    });
  }

  const newRoom = await createRoom(body);
  return newRoom;
});
