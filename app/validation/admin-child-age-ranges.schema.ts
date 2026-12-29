import * as yup from "yup";

export const adminChildAgeRangeSchema = yup.object({
  min_age: yup.number()
    .typeError("حداقل سن باید عدد باشد")
    .integer("حداقل سن باید عدد صحیح باشد")
    .min(0, "حداقل سن نباید منفی باشد")
    .max(65535, "سن خارج از محدوده مجاز است")
    .required("حداقل سن الزامی است"),
  max_age: yup.number()
    .typeError("حداکثر سن باید عدد باشد")
    .integer("حداکثر سن باید عدد صحیح باشد")
    .min(yup.ref("min_age"), "حداکثر سن نباید از حداقل سن کمتر باشد")
    .max(65535, "سن خارج از محدوده مجاز است")
    .required("حداکثر سن الزامی است"),
});
