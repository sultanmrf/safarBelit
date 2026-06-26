import { useHomeStore } from "~~/stores/home";
import { useHomeRepository } from "~~/repositories/home.repository";

export const useHome = () => {
  const store = useHomeStore();
  const repo = useHomeRepository();

  const fetchHomeData = async () => {
    try {
      const { data: cities } = await useAsyncData(
        "home-cities",
        () => repo.getCities(),
        {
          server: true,
          lazy: false,
        },
      );

      if (cities.value) {
        store.setCities(cities.value);
      } // store.setBlog(cities);
      // store.setCities(cities);
      // store.setTours(tours);
      // store.setHotels(hotels);
    } catch (error) {
      console.error("خطای سمت سرور", error);
    }
  };

  return {
    tours: computed(() => store.popularTours),
    hotels: computed(() => store.popularHotels),
    cities: computed(() => store.cities),
    fetchHomeData,
  };
};
