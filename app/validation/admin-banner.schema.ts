import * as yup from "yup";

const nullableString = () =>
  yup.string().trim().transform((value) => value === "" ? null : value).nullable().defined();

const dateTime = () =>
  nullableString().test(
    "date-time",
    "تاریخ و ساعت را به‌صورت ISO 8601 همراه با منطقه زمانی وارد کنید",
    (value) => value == null || (
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/.test(value) &&
      Number.isFinite(Date.parse(value))
    ),
  );

export const adminBannerSchema = yup.object({
  title: yup.string().trim().required("عنوان بنر الزامی است"),
  placement: yup.string().trim().required("جایگاه بنر الزامی است"),
  link_url: nullableString().test(
    "safe-url",
    "لینک باید یک آدرس HTTP/HTTPS یا مسیر داخلی معتبر باشد",
    (value) => {
      if (value == null) return true;
      if (/[\s\\\u0000-\u001f]/.test(value)) return false;
      if (value.startsWith("/") && !value.startsWith("//")) return true;
      try {
        const url = new URL(value);
        return (url.protocol === "https:" || url.protocol === "http:") && !!url.hostname;
      } catch {
        return false;
      }
    },
  ),
  is_active: yup.boolean().required("وضعیت الزامی است"),
  sort_order: yup.number()
    .typeError("ترتیب نمایش باید عدد باشد")
    .integer("ترتیب نمایش باید عدد صحیح باشد")
    .min(0, "ترتیب نمایش نمی‌تواند منفی باشد")
    .required("ترتیب نمایش الزامی است"),
  starts_at: dateTime(),
  ends_at: dateTime().test(
    "after-start",
    "پایان نمایش باید بعد از شروع نمایش باشد",
    function (value) {
      const start = this.parent.starts_at;
      return !value || !start || Date.parse(value) > Date.parse(start);
    },
  ),
});

export type AdminBannerSchemaValues = yup.InferType<typeof adminBannerSchema>;
