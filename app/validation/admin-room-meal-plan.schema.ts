import * as yup from "yup";

export const adminRoomMealPlanSchema = yup.object({
  meal_plan_type: yup
    .string()
    .trim()
    .required("نوع پلن غذایی الزامی است"),
  base_price: yup
    .number()
    .nullable()
    .transform((value, originalValue) =>
      originalValue === "" || originalValue === null ? null : value,
    )
    .typeError("قیمت پایه باید عدد باشد")
    .integer("قیمت پایه باید عدد صحیح باشد")
    .min(0, "قیمت پایه نمی‌تواند منفی باشد")
    .optional(),
  is_active: yup.boolean().default(true),
  sort_order: yup
    .number()
    .typeError("ترتیب نمایش باید عدد باشد")
    .integer("ترتیب نمایش باید عدد صحیح باشد")
    .min(0, "ترتیب نمایش نمی‌تواند کمتر از صفر باشد")
    .default(0),
});

export type AdminRoomMealPlanSchemaValues = yup.InferType<
  typeof adminRoomMealPlanSchema
>;