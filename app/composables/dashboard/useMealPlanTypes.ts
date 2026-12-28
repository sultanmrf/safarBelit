import type { MealPlanTypeOption } from "~~/types/hotel/admin-room";
import { useMealPlanTypesRepository } from "~~/repositories/dashboard/meal-plan-types.repository";

export const useMealPlanTypes = () => {
  const repository = useMealPlanTypesRepository();

  const { data, pending, error: fetchError, refresh } = repository.getAll();
debugger;
  const options = computed<MealPlanTypeOption[]>(() => data.value?.data ?? []);

  const optionItems = computed(() =>
    options.value.map((item) => ({
      label: item.label,
      value: item.value,
    })),
  );

  return {
    options,
    optionItems,
    loading: pending,
    fetchError,
    refresh,
  };
};