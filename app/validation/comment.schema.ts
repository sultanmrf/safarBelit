import * as yup from "yup";

export const commentSchema = yup.object({
  fullName: yup
    .string()
    .required("نام و نام خانوادگی الزامی است")
    .min(3, "نام باید حداقل ۳ کاراکتر باشد"),

  phone: yup
    .string()
    .required("شماره تلفن الزامی است")
    .matches(/^09\d{9}$/, "شماره تلفن معتبر نیست (مثال: 09123456789)"),

  rating: yup
    .number()
    .required("امتیاز الزامی است")
    .min(1, "لطفاً یک ستاره انتخاب کنید")
    .max(5, "حداکثر امتیاز ۵ است"),

  comment: yup
    .string()
    .required("نظر الزامی است")
    .min(10, "نظر باید حداقل ۱۰ کاراکتر باشد"),
});
