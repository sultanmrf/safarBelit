import * as yup from "yup";

export const amenityAdminSchema = yup.object({
  amenity_category_id: yup
    .number()
    .typeError("انتخاب دسته\u200cبندی الزامی است")
    .min(1, "انتخاب دسته\u200cبندی الزامی است")
    .required("انتخاب دسته\u200cبندی الزامی است"),

  name: yup.string().trim().required("نام امکان الزامی است"),

  slug: yup.string().trim().required("اسلاگ الزامی است"),

  is_active: yup.boolean().default(true),
});

export type AmenityAdminSchemaValues = yup.InferType<
  typeof amenityAdminSchema
>;
