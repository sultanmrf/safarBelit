import { useForm, useField } from "vee-validate";
import { villaSearchSchema } from "@/validation/villa-search.schema";

export function useVillaSearchForm() {
  const { post, error } = useHttp();

  const { handleSubmit } = useForm({
    validationSchema: villaSearchSchema,
    validateOnMount: false,
    validateOnChange: true,
  });

  const { value: city, errorMessage: cityError } = useField<string>("city");
  const { value: checkin, errorMessage: checkinError } =
    useField<string>("checkin");
  const { value: checkout, errorMessage: checkoutError } =
    useField<string>("checkout");
  const { value: guests, errorMessage: guestsError } = useField<number>(
    "guests",
    undefined,
    {
      initialValue: 1,
    },
  );

  const submit = handleSubmit(async (values) => {
    const result = await post("/hotels/search", values);

    if (!result) return;

    console.log("Hotels:", result);
  });

  const countGuests = computed(() => {
    return guests.value + " نفر ";
  });

  function increaseGuests() {
    guests.value++;
  }

  function decreaseGuests() {
    if (guests.value > 1) guests.value--;
  }

  return {
    city,
    checkin,
    checkout,
    guests,
    cityError,
    checkinError,
    checkoutError,
    guestsError,
    countGuests,
    submit,
    increaseGuests,
    decreaseGuests,
  };
}
