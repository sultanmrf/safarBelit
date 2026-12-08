
import { useLoading } from "~/composables/useLoading";

interface HttpOptions {
  showLoading?: boolean;
  headers?: HeadersInit;
}

export function useHttp() {
  const config = useRuntimeConfig();
  const { start, stop } = useLoading();

  const error = ref<unknown>(null);
  const token = useCookie<string | null>("admin_token");

  const request = async <T>(
    url: string,
    options: HttpOptions & RequestInit = {},
  ): Promise<T | null> => {
    const showLoading = options.showLoading !== false;

    try {
      error.value = null;

      if (showLoading) start();

      const headers = new Headers(options.headers);

      headers.set("Accept", "application/json");

      if (
        options.body &&
        typeof options.body === "string"
      ) {
        headers.set("Content-Type", "application/json");
      }

      if (token.value) {
        headers.set(
          "Authorization",
          `Bearer ${token.value}`,
        );
      }

      return await $fetch<T>(url, {
        baseURL: config.public.apiBase,
        ...options,
        headers,
      });
    } catch (err: unknown) {
      error.value = err;
      return null;
    } finally {
      if (showLoading) stop();
    }
  };

  const get = <T>(
    url: string,
    options: HttpOptions = {},
  ) => {
    return request<T>(url, {
      ...options,
      method: "GET",
    });
  };

  const post = <T>(
    url: string,
    body?: unknown,
    options: HttpOptions = {},
  ) => {
    return request<T>(url, {
      ...options,
      method: "POST",
      body,
    });
  };

  const put = <T>(
    url: string,
    body?: unknown,
    options: HttpOptions = {},
  ) => {
    return request<T>(url, {
      ...options,
      method: "PUT",
      body,
    });
  };

  const del = <T>(
    url: string,
    options: HttpOptions = {},
  ) => {
    return request<T>(url, {
      ...options,
      method: "DELETE",
    });
  };

  return {
    error,
    get,
    post,
    put,
    del,
  };
}
