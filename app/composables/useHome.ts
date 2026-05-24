import { useHomeStore } from "~~/stores/home";
import { useHomeRepository } from "~~/repositories/home.repository";

export const useHome = () => {
  const store = useHomeStore();
  const repo = useHomeRepository();

  const fetchHomeData = async () => {
    try {
      const [cities, tours, hotels] = await Promise.all([
        repo.getCities(),
        repo.getBlog(),
        repo.getPopularTours(),
        repo.getPopularHotels()
      ]);

      store.setBlog(cities);
      store.setCities(cities);
      store.setTours(tours);
      store.setHotels(hotels);
    } catch (error) {
      console.error("خطای سمت سرور", error);
    }
  };

  return {
    tours: computed(() => store.popularTours),
    hotels: computed(() => store.popularHotels),
    fetchHomeData
  };
};
