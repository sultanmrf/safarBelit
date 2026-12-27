import type { MealPlanTypesResponse } from "~~/types/hotel/admin-room";

const MEAL_PLAN_TYPES_PATH = "/admin/meal-plan-types";

export const useMealPlanTypesRepository = () => {
  const { get, error } = useHttp();

  const index = () =>
    get<MealPlanTypesResponse>(MEAL_PLAN_TYPES_PATH, {
      showLoading: false,
    });

  const getAll = () =>
    useAPIFetch<MealPlanTypesResponse>(MEAL_PLAN_TYPES_PATH, {
      key: "admin-meal-plan-types",
      showLoading: false,
    });

  return { index, getAll, error };
};