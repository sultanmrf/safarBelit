export default defineEventHandler(() => {
  throw createError({
    statusCode: 404,
    statusMessage: "مسیر موک هتل غیرفعال است",
  });
});
