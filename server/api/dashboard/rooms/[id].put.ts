// server/api/dashboard/rooms/[id].put.ts
import { updateRoom } from "~~/server/utils/rooms";
import type { Room } from "~~/types/room";

export default defineEventHandler(async (event) => {
  const id = Number(event.context.params?.id);
  const body = await readBody<Partial<Room>>(event);

  const updatedRoom = await updateRoom(id, body);

  if (!updatedRoom) {
    throw createError({
      statusCode: 404,
      message: "اتاق یافت نشد",
    });
  }

  return updatedRoom;
});
