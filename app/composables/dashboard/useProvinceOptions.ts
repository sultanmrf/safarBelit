import type { Province, ProvincesListResponse } from "~~/types/provinces";
import { useProvincesRepository } from "~~/repositories/dashboard/provinces.repository";

export interface ProvinceSelectItem {
  label: string;
  value: number;
}

export const useProvinceOptions = () => {
  const repository = useProvincesRepository();

  const { data, pending, error } = repository.getAll({
    page: 1,
    per_page: 100,
  });

  const provinces = computed<Province[]>(() => {
    const response = data.value as unknown as ProvincesListResponse | null;
    return response?.data ?? [];
  });

  const items = computed<ProvinceSelectItem[]>(() =>
    provinces.value.map((province) => ({
      label: province.name,
      value: province.id,
    })),
  );

  return {
    items,
    loading: pending,
    error,
  };
};