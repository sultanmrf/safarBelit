import * as yup from "yup";

const price = yup.number()
  .typeError("مبلغ باید عدد باشد")
  .integer("مبلغ باید عدد صحیح باشد")
  .min(0, "مبلغ نمی‌تواند منفی باشد")
  .max(9000000000000000, "مبلغ خارج از محدوده مجاز است");

export const adminDailyPriceSchema = yup.object({
  original_price: price.required("قیمت اصلی الزامی است"),
  final_price: price.required("قیمت نهایی الزامی است")
    .max(yup.ref("original_price"), "قیمت نهایی نباید از قیمت اصلی بیشتر باشد"),
  change_extra_person_price: yup.boolean().required(),
  extra_person_price: price.nullable().when("change_extra_person_price", {
    is: false,
    then: (schema) => schema.notRequired(),
  }),
});

export const dailyPriceRangeSchema = yup.object({
  from: yup.string().required("تاریخ شروع الزامی است").matches(/^\d{4}-\d{2}-\d{2}$/, "تاریخ شروع نامعتبر است"),
  to: yup.string().required("تاریخ پایان الزامی است").matches(/^\d{4}-\d{2}-\d{2}$/, "تاریخ پایان نامعتبر است"),
}).test("date-range", "بازه تاریخ نامعتبر است یا بیش از ۳۶۶ روز است", (values) => {
  if (!values.from || !values.to) return false;
  const start = new Date(values.from + "T00:00:00Z");
  const end = new Date(values.to + "T00:00:00Z");
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) return false;
  return start.toISOString().slice(0, 10) === values.from
    && end.toISOString().slice(0, 10) === values.to
    && end.getTime() >= start.getTime()
    && (end.getTime() - start.getTime()) / 86400000 < 366;
});
