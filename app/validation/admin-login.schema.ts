import * as yup from "yup";

export const adminLoginSchema = yup.object({
  email: yup
    .string()
    .required("ایمیل الزامی است")
    .email("ایمیل وارد شده معتبر نیست"),

  password: yup
    .string()
    .required("رمز عبور الزامی است")
  });
