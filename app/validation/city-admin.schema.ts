import * as yup from "yup";

export const cityAdminSchema = yup.object({
  province_id: yup
    .number()
    .typeError("انتخاب استان الزامی است")
    .required("انتخاب استان الزامی است"),

  name: yup.string().trim().required("نام شهر الزامی است"),

  slug: yup.string().trim().required("اسلاگ الزامی است"),

  short_description: yup
    .string()
    .max(500, "توضیح کوتاه حداکثر ۵۰۰ کاراکتر است")
    .default(""),

  description: yup.string().default(""),

  is_featured_homepage: yup.boolean().default(false),

  is_featured_blog: yup.boolean().default(false),

  homepage_sort_order: yup.number().default(0),

  blog_sort_order: yup.number().default(0),
});

export type CityAdminSchemaValues = yup.InferType<typeof cityAdminSchema>;