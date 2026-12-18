import * as yup from "yup";

export const provinceAdminSchema = yup.object({
  name: yup.string().trim().required("نام استان الزامی است"),

  slug: yup.string().trim().required("اسلاگ الزامی است"),

  description: yup.string().default(""),

  sort_order: yup.number().default(0),
});

export type ProvinceAdminSchemaValues = yup.InferType<typeof provinceAdminSchema>;