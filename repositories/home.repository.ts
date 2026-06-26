export const useHomeRepository = () => {
  const api = useApi();

  return {
    getCities: () => api.get("/cities"),
    // getPopularTours: () => api.get("/tours/popular"),
    // getPopularHotels: () => api.get("/hotels/popular"),
    // getVillaCategories: () => api.get("/villa/categories"),
    // getBlog: () => api.get("/villa/categories"),
  };
};
