import { defineStore } from "pinia";
import type { AdminProfile } from "~~/types/auth";

export const useAuthStore = defineStore("auth", () => {
  const admin = ref<AdminProfile | null>(null);
  const token = ref<string | null>(null);

  const setSession = (payload: { admin: AdminProfile; token: string }) => {
    admin.value = payload.admin;
    token.value = payload.token;
  };

  const clearSession = () => {
    admin.value = null;
    token.value = null;
  };

  return {
    admin,
    token,
    setSession,
    clearSession,
  };
});
