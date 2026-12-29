import * as yup from "yup";

export const adminHotelPolicySchema = yup.object({
  title: yup.string().trim().required("عنوان الزامی است"),
  body: yup.string().trim().required("متن قانون الزامی است"),
  sort_order: yup.number()
    .typeError("ترتیب نمایش باید عدد باشد")
    .integer("ترتیب نمایش باید عدد صحیح باشد")
    .min(0, "ترتیب نمایش نباید منفی باشد")
    .required("ترتیب نمایش الزامی است"),
});
