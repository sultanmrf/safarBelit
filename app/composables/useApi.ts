import { useLoading } from "~/composables/useLoading";

export function useApi() {
  const config = useRuntimeConfig();
  const { start, stop } = useLoading();

  const error = ref<any>(null);

  const request = async <T>(
    url: string,
    options: any = {},
  ): Promise<T | null> => {
    try {
      start();
      error.value = null;

      const response = await $fetch<T>(url, {
        baseURL: config.public.apiBase,

        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          ...options.headers,
        },

        ...options,
      });

      return response;
    } catch (err: any) {
      error.value = err?.data || err;
      stop();
      return null;
    } finally {
      stop();
    }
  };

  const get = <T>(url: string, options = {}) =>
    request<T>(url, { ...options, method: "GET" });

  const post = <T>(url: string, body?: any, options = {}) =>
    request<T>(url, { ...options, method: "POST", body });

  const put = <T>(url: string, body?: any, options = {}) =>
    request<T>(url, { ...options, method: "PUT", body });

  const del = <T>(url: string, options = {}) =>
    request<T>(url, { ...options, method: "DELETE" });

  return {
    error,
    get,
    post,
    put,
    del,
  };
}
