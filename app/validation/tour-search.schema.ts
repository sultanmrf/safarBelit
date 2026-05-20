import * as yup from "yup";

export const tourSearchSchema = yup.object({
  cityOrigin: yup
    .string()
    .required("لطفا شهر مبدا را وارد کنید")
    .min(2, "حداقل ۲ کاراکتر"),

  cityDestination: yup
    .string()
    .required("لطفا شهر مقصد را وارد کنید")
    .min(2, "حداقل ۲ کاراکتر"),

  checkin: yup.string().required("تاریخ ورود الزامی است"),

  checkout: yup
    .string()
    .required("تاریخ خروج الزامی است")
    .test(
      "is-after-checkin",
      "تاریخ خروج باید بعد از تاریخ ورود باشد",
      function (value) {
        const checkin = this.parent.checkin;
        if (!checkin || !value) return true;
        return new Date(value) > new Date(checkin);
      },
    ),

  guests: yup
    .number()
    .required("تعداد نفرات را مشخص کنید")
    .min(1, "حداقل یک نفر باید انتخاب شود"),
});
