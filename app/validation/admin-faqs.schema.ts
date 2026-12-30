import * as yup from "yup";

export const adminHotelFaqSchema = yup.object({
  question: yup
    .string()
    .trim()
    .required("متن سؤال الزامی است")
    .max(2000, "متن سؤال نباید بیشتر از ۲۰۰۰ کاراکتر باشد")
    .test(
      "no-html-tags",
      "متن سؤال نباید شامل تگ HTML باشد",
      (value) => !value || !/<[^>]*>/u.test(value),
    ),
  answer: yup
    .string()
    .trim()
    .required("متن پاسخ الزامی است")
    .max(20000, "متن پاسخ نباید بیشتر از ۲۰۰۰۰ کاراکتر باشد")
    .test(
      "no-html-tags",
      "متن پاسخ نباید شامل تگ HTML باشد",
      (value) => !value || !/<[^>]*>/u.test(value),
    ),
  is_active: yup.boolean().required("وضعیت الزامی است"),
  sort_order: yup.number()
    .typeError("ترتیب نمایش باید عدد باشد")
    .integer("ترتیب نمایش باید عدد صحیح باشد")
    .min(0, "ترتیب نمایش نباید منفی باشد")
    .required("ترتیب نمایش الزامی است"),
});
