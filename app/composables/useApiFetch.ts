
import type { UseFetchOptions } from '#app'
import { useLoading } from '~/composables/useLoading'

export type CustomFetchOptions<T> = UseFetchOptions<T> & {
  showLoading?: boolean
}

export function useAPIFetch<T>(
  url: string | (() => string),
  options: CustomFetchOptions<T> = {}
) {
  const config = useRuntimeConfig()
  const token = useCookie<string | null>('admin_token')
  const { showLoading = false, ...fetchOptions } = options
  const { start, stop } = useLoading()

  const defaultOptions: UseFetchOptions<T> = {
    baseURL: config.public.apiBase,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token.value
        ? { Authorization: `Bearer ${token.value}` }
        : {})
    },
    onRequest(context) {
      if (showLoading) start()

      if (typeof fetchOptions.onRequest === 'function') {
        fetchOptions.onRequest(context)
      }
    },
    onResponse(context) {
      if (showLoading) stop()

      if (typeof fetchOptions.onResponse === 'function') {
        fetchOptions.onResponse(context)
      }
    },
    onResponseError(context) {
      if (showLoading) stop()

      if (typeof fetchOptions.onResponseError === 'function') {
        fetchOptions.onResponseError(context)
      }
    }
  }

  return useFetch<T>(url, {
    ...defaultOptions,
    ...fetchOptions,
    headers: {
      ...defaultOptions.headers,
      ...fetchOptions.headers
    }
  })
}
