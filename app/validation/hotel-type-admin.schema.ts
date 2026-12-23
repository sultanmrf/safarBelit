import * as yup from "yup";

export const hotelTypeAdminSchema = yup.object({
  name: yup.string().trim().required("نام نوع اقامتگاه الزامی است"),

  slug: yup.string().trim().required("اسلاگ الزامی است"),

  is_active: yup.boolean().default(true),

  sort_order: yup.number().min(0, "ترتیب نمی‌تواند منفی باشد").default(0),
});

export type HotelTypeAdminSchemaValues = yup.InferType<
  typeof hotelTypeAdminSchema
>;