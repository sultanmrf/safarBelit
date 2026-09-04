export const useHomeRepository = () => {
  const {get} = useHttp();

  return {
    getCities: () => get("/cities"),
    // getPopularTours: () => api.get("/tours/popular"),
    // getPopularHotels: () => api.get("/hotels/popular"),
    // getVillaCategories: () => api.get("/villa/categories"),
    // getBlog: () => api.get("/villa/categories"),
  };
};
