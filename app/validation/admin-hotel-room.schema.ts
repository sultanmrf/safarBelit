import * as yup from "yup";

const roomBaseFields = {
  name: yup
    .string()
    .trim()
    .required("نام اتاق الزامی است")
    .max(150, "نام اتاق حداکثر ۱۵۰ کاراکتر است"),
  description: yup
    .string()
    .nullable()
    .transform((value) => (value === "" ? null : value))
    .max(10000, "توضیحات حداکثر ۱۰٬۰۰۰ کاراکتر است")
    .optional(),
  base_capacity: yup
    .number()
    .typeError("ظرفیت پایه باید عدد باشد")
    .integer("ظرفیت پایه باید عدد صحیح باشد")
    .min(1, "ظرفیت پایه حداقل ۱ نفر است")
    .max(65535, "ظرفیت پایه بیش از حد مجاز است")
    .required("ظرفیت پایه الزامی است"),
  extra_capacity: yup
    .number()
    .typeError("ظرفیت اضافه باید عدد باشد")
    .integer("ظرفیت اضافه باید عدد صحیح باشد")
    .min(0, "ظرفیت اضافه نمی‌تواند منفی باشد")
    .max(65535, "ظرفیت اضافه بیش از حد مجاز است")
    .default(0),
  bed_count: yup
    .number()
    .nullable()
    .transform((value, originalValue) =>
      originalValue === "" || originalValue === null ? null : value,
    )
    .typeError("تعداد تخت باید عدد باشد")
    .integer("تعداد تخت باید عدد صحیح باشد")
    .min(1, "تعداد تخت حداقل ۱ است")
    .max(65535, "تعداد تخت بیش از حد مجاز است")
    .optional(),
  is_active: yup.boolean().default(true),
  sort_order: yup
    .number()
    .typeError("ترتیب نمایش باید عدد باشد")
    .integer("ترتیب نمایش باید عدد صحیح باشد")
    .min(0, "ترتیب نمایش نمی‌تواند کمتر از صفر باشد")
    .default(0),
};

export const adminHotelRoomCreateSchema = yup.object(roomBaseFields);

export const adminHotelRoomUpdateSchema = yup.object(roomBaseFields);

export type AdminHotelRoomCreateSchemaValues = yup.InferType<
  typeof adminHotelRoomCreateSchema
>;
export type AdminHotelRoomUpdateSchemaValues = yup.InferType<
  typeof adminHotelRoomUpdateSchema
>;