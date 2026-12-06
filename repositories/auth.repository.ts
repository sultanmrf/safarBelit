import type { AdminLoginPayload, AdminLoginResponse } from "~~/types/auth";

export const useAuthRepository = () => {
  const config = useRuntimeConfig();
  const { post, error } = useHttp();

  const login = (payload: AdminLoginPayload) => {
    return post<AdminLoginResponse>(`${config.public.apiBase}/admin/auth/login`, payload);
  };

  return { login, error };
};
