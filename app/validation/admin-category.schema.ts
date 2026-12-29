import * as yup from "yup";

export const adminCategorySchema = yup.object({
  name: yup.string().trim().required("نام الزامی است"),
  slug: yup.string().trim().required("اسلاگ الزامی است"),
  is_active: yup.boolean().required(),
  sort_order: yup.number()
    .typeError("ترتیب نمایش باید عدد باشد")
    .integer("ترتیب نمایش باید عدد صحیح باشد")
    .min(0, "ترتیب نمایش نمی‌تواند منفی باشد")
    .required("ترتیب نمایش الزامی است"),
});
