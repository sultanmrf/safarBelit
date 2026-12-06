import { randomUUID } from "node:crypto";
import { findAdminByCredentials } from "~~/server/utils/admins.repository";
import type { AdminLoginPayload, AdminLoginResponse } from "~~/types/auth";

export default defineEventHandler(async (event): Promise<AdminLoginResponse> => {
  const body = await readBody<AdminLoginPayload>(event);

  if (!body?.email?.trim() || !body?.password) {
    throw createError({
      statusCode: 422,
      message: "ایمیل و رمز عبور الزامی است",
    });
  }

  const admin = await findAdminByCredentials(body.email, body.password);

  if (!admin) {
    throw createError({
      statusCode: 401,
      message: "ایمیل یا رمز عبور نادرست است",
    });
  }

  return {
    success: true,
    token: randomUUID(),
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
    },
  };
});
