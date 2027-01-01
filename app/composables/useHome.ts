import { useHomeRepository } from "~~/repositories/home.repository";

export const useHome = () => {
  const repo = useHomeRepository();

  const { data, status, error: asyncError, refresh } = useAsyncData(
    "homepage",
    async () => {
      const response = await repo.getHomepage();
      return {
        content: response ? {
          banners: response.data.banners,
          featured_cities: response.data.featured_cities,
          featured_hotels: response.data.featured_hotels,
        } : null,
        failed: response === null,
      };
    },
    { server: true, lazy: false },
  );

  const banners = computed(() => data.value?.content?.banners ?? []);
  const cities = computed(() => (data.value?.content?.featured_cities ?? []).map((city) => ({
    title: city.name,
    slug: city.slug,
    thumbnail: city.featured_image?.url ?? "",
    link: `/hotels/${encodeURIComponent(city.slug)}`,
  })));
  const hotels = computed(() => data.value?.content?.featured_hotels ?? []);
  const loading = computed(() => status.value === "pending");
  const error = computed(() => asyncError.value ?? (data.value?.failed ? "خطا در دریافت اطلاعات صفحه اصلی" : null));

  return { banners, cities, hotels, loading, error, refresh };
};
