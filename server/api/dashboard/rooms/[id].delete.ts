import { deleteRoom } from "~~/server/utils/rooms";

export default defineEventHandler(async (event) => {
  const id = Number(event.context.params?.id);

  const success = await deleteRoom(id);

  if (!success) {
    throw createError({
      statusCode: 404,
      message: "اتاق یافت نشد",
    });
  }

  return { success: true };
});
