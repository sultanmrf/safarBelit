import { useLoading } from "~/composables/useLoading";

export function useHttp() {
  const config = useRuntimeConfig();
  const { start, stop } = useLoading();
  const error = ref<any>(null);
  
  const request = async <T>(
    url: string,
    options: any = {},
  ): Promise<T | null> => {
    const showLoading = options.showLoading !== false;

    try {
      error.value = null;

      if (showLoading) start();

      return await $fetch<T>(url, {
        baseURL: config.public.apiBase,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          ...options.headers,
        },
        ...options,
      });
    } catch (err: any) {
      error.value = err?.data || err?.message || err;
      return null;
    } finally {
      if (showLoading) stop();
    }
  };

  const get = <T>(url: string, options = {}) =>
    request<T>(url, {
      method: "GET",
      ...options,
    });

  const post = <T>(url: string, body?: any, options = {}) =>
    request<T>(url, {
      method: "POST",
      body,
      ...options,
    });

  const put = <T>(url: string, body?: any, options = {}) =>
    request<T>(url, {
      method: "PUT",
      body,
      ...options,
    });

  const del = <T>(url: string, options = {}) =>
    request<T>(url, {
      method: "DELETE",
      ...options,
    });

  return {
    error,
    get,
    post,
    put,
    del,
  };
}