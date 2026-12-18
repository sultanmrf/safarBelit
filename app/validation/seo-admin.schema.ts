import * as yup from "yup";

export const seoAdminSchema = yup.object({
  meta_title: yup
    .string()
    .trim()
    .required("عنوان متا الزامی است"),

  meta_description: yup
    .string()
    .trim()
    .required("توضیحات متا الزامی است"),
});

export type SeoAdminSchemaValues = yup.InferType<typeof seoAdminSchema>;