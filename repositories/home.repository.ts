import type { HomepageResponse } from "~~/types/homepage";

export const useHomeRepository = () => {
  const { get } = useHttp();

  const getHomepage = () =>
    get<HomepageResponse>("/homepage", { showLoading: false });

  return { getHomepage };
};
