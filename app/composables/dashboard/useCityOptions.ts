import type { CitiesListResponse, City } from "~~/types/cities";
import { useCitiesRepository } from "~~/repositories/dashboard/cities.repository";

export interface CitySelectItem {
  label: string;
  value: number;
}

export const useCityOptions = () => {
  const repository = useCitiesRepository();

  const { data, pending, error } = repository.getAll({
    page: 1,
    per_page: 100,
  });

  const cities = computed<City[]>(() => {
    const response = data.value as unknown as CitiesListResponse | null;
    return response?.data ?? [];
  });

  const items = computed<CitySelectItem[]>(() =>
    cities.value.map((city) => ({
      label: city.name,
      value: city.id,
    })),
  );

  return {
    items,
    loading: pending,
    error,
  };
};
