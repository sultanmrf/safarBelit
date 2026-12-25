import * as yup from "yup";

export const galleryCategoryAdminSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("نام دسته‌بندی الزامی است")
    .max(150, "نام دسته‌بندی حداکثر ۱۵۰ کاراکتر است"),

  slug: yup
    .string()
    .trim()
    .required("اسلاگ الزامی است")
    .max(180, "اسلاگ حداکثر ۱۸۰ کاراکتر است")
    .matches(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "اسلاگ فقط می‌تواند شامل حروف انگلیسی کوچک، اعداد و خط تیره باشد",
    ),

  sort_order: yup
    .number()
    .typeError("ترتیب نمایش باید عدد باشد")
    .integer("ترتیب نمایش باید عدد صحیح باشد")
    .min(0, "ترتیب نمایش نمی‌تواند کمتر از صفر باشد")
    .max(65535, "ترتیب نمایش حداکثر ۶۵۵۳۵ است")
    .required("ترتیب نمایش الزامی است")
    .default(0),
});

export type GalleryCategoryAdminSchemaValues = yup.InferType<
  typeof galleryCategoryAdminSchema
>;
