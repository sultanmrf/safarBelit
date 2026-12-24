import * as yup from "yup";

export const streetAdminSchema = yup.object({
  city_id: yup
    .number()
    .typeError("انتخاب شهر الزامی است")
    .required("انتخاب شهر الزامی است"),

  name: yup
    .string()
    .trim()
    .required("نام خیابان الزامی است")
    .max(180, "نام خیابان حداکثر ۱۸۰ کاراکتر است"),
});

export type StreetAdminSchemaValues = yup.InferType<
  typeof streetAdminSchema
>;
