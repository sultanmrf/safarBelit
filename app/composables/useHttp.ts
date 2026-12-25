
import { useLoading } from "~/composables/useLoading";

interface HttpOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
  showLoading?: boolean;
  [key: string]: unknown;
}

export function useHttp() {
  const config = useRuntimeConfig();
  const { start, stop } = useLoading();

  const error = ref<unknown>(null);
  const token = useCookie<string | null>("admin_token");

  const request = async <T>(
    url: string,
    options: HttpOptions = {},
  ): Promise<T | null> => {
    const showLoading = options.showLoading !== false;

    try {
      error.value = null;

      if (showLoading) start();

      const isFormData =
        typeof FormData !== "undefined" && options.body instanceof FormData;

      const headers: Record<string, string> = {
        Accept: "application/json",
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...options.headers,
      };

      if (token.value) {
        headers.Authorization = `Bearer ${token.value}`;
      }

      return await $fetch<T>(url, {
        ...options,
        baseURL: config.public.apiBase,
        headers,
      });
    } catch (err: unknown) {
      const fetchError = err as {
        data?: unknown;
        message?: string;
      };

      error.value = fetchError?.data || fetchError?.message || err;

      return null;
    } finally {
      if (showLoading) stop();
    }
  };

  const get = <T>(url: string, options: HttpOptions = {}) =>
    request<T>(url, {
      ...options,
      method: "GET",
    });

  const post = <T>(url: string, body?: unknown, options: HttpOptions = {}) =>
    request<T>(url, {
      ...options,
      method: "POST",
      body,
    });

  const put = <T>(url: string, body?: unknown, options: HttpOptions = {}) =>
    request<T>(url, {
      ...options,
      method: "PUT",
      body,
    });

  const patch = <T>(url: string, body?: unknown, options: HttpOptions = {}) =>
    request<T>(url, {
      ...options,
      method: "PATCH",
      body,
    });

  const del = <T>(url: string, options: HttpOptions = {}) =>
    request<T>(url, {
      ...options,
      method: "DELETE",
    });

  return {
    error,
    get,
    post,
    put,
    patch,
    del,
  };
};
