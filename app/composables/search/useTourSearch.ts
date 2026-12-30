import { useForm, useField } from "vee-validate";
import { tourSearchSchema } from "@/validation/tour-search.schema";

export function useTourSearchForm() {
  const { post, error } = useHttp();

  const { handleSubmit } = useForm({
    validationSchema: tourSearchSchema,
    validateOnMount: false,
    validateOnChange: true,
  });

  const { value: cityOrigin, errorMessage: cityOriginError } =
    useField<string>("cityOrigin");
  const { value: cityDestination, errorMessage: cityDestinationError } =
    useField<string>("cityDestination");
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

  const isRotating = ref(false);
  const swapCities = () => {
    isRotating.value = true;

    setTimeout(() => {
      isRotating.value = false;
    }, 400);
    const temp = cityOrigin.value;
    cityOrigin.value = cityDestination.value;
    cityDestination.value = temp;
  };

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
    countGuests,
    swapCities,
    isRotating,
    submit,
    increaseGuests,
    decreaseGuests,
  };
}
