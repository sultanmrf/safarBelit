export const useHomeRepository = () => {
  const api = useApi();

  return {
    getCities: () => api.get('/home/cities'),
    getPopularTours: () => api.get('/home/tours/popular'),
    getPopularHotels: () => api.get('/home/hotels/popular'),
    getVillaCategories: () => api.get('/home/villa/categories'),
    getBlog: () => api.get('/home/villa/categories'),
  };
};
