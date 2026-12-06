import { useForm, useField } from "vee-validate";
import { useAuthRepository } from "~~/repositories/auth.repository";
import { useAuthStore } from "~~/stores/auth";
import { adminLoginSchema } from "@/validation/admin-login.schema";

const TOKEN_COOKIE = "admin_token";

function resolveErrorMessage(err: unknown): string {
  if (err && typeof err === "object" && "message" in err) {
    const message = (err as { message: unknown }).message;
    if (typeof message === "string" && message.trim()) return message;
  }

  if (typeof err === "string" && err.trim()) return err;

  return "ورود ناموفق بود. دوباره تلاش کنید.";
}

export function useAdminLogin() {
  const { login, error } = useAuthRepository();
  const store = useAuthStore();
  const router = useRouter();

  const tokenCookie = useCookie<string | null>(TOKEN_COOKIE, {
    maxAge: 60 * 60 * 24 * 7,
    sameSite: "lax",
    path: "/",
  });

  const isSubmitting = ref(false);
  const serverError = ref<string | null>(null);

  const { handleSubmit } = useForm({
    validationSchema: adminLoginSchema,
    validateOnMount: false,
  });

  const { value: email, errorMessage: emailError } = useField<string>("email", undefined, {
    initialValue: "",
  });
  const { value: password, errorMessage: passwordError } = useField<string>(
    "password",
    undefined,
    { initialValue: "" },
  );

  const submit = handleSubmit(async (values) => {
    isSubmitting.value = true;
    serverError.value = null;

    const result = await login({
      email: values.email,
      password: values.password,
    });

    isSubmitting.value = false;

    if (!result) {
      serverError.value = resolveErrorMessage(error.value);
      return;
    }

    store.setSession({ admin: result.data.user, token: result.data.token });
    tokenCookie.value = result.data.token;

    await router.push("/admin/dashboard");
  });

  return {
    email,
    password,
    emailError,
    passwordError,
    serverError,
    isSubmitting,
    submit,
  };
}
