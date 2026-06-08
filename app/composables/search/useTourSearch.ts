
import { useForm, useField } from "vee-validate";
import { tourSearchSchema } from "@/validation/tour-search.schema";

export function useTourSearchForm() {
  const { post, error } = useApi();

  const { handleSubmit } = useForm({
    validationSchema: tourSearchSchema,
    validateOnMount: false,
    validateOnChange: true,
  });

  const { value: cityOrigin, errorMessage: cityOriginError } = useField("cityOrigin");
  const { value: cityDestination, errorMessage: cityDestinationError } = useField("cityDestination");
  const { value: checkin, errorMessage: checkinError } = useField("checkin");
  const { value: checkout, errorMessage: checkoutError } = useField("checkout");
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

  function increaseGuests() {
    guests.value++;
  }

  function decreaseGuests() {
    if (guests.value > 1) guests.value--;
  }

  return {
    cityOrigin,
    cityDestination,
    checkin,
    checkout,
    guests,
    cityOriginError,
    cityDestinationError,
    checkinError,
    checkoutError,
    guestsError,
    submit,
    increaseGuests,
    decreaseGuests,
  };
}
