import type { Amenities, AmenitiesPayload } from "~~/types/amenities"

export const useAmentiesRepository = () => {
  const config = useRuntimeConfig();
  const { post, put,  get, del, error } = useHttp();

  const baseUrl = `${config.public.apiBase}/admin/amenities`;

  const index = () => {
    return get<Amenities[]>(baseUrl)
  }

   const show = (amenity_id: number) => {
    return get<Amenities>(`${baseUrl}/${amenity_id}`)
  }

  const create = (payload: AmenitiesPayload) => {
    return post<AmenitiesPayload>(baseUrl, payload)
  }

  const update = (payload: AmenitiesPayload, amenity_id: number) => {
    return put<AmenitiesPayload>(`${baseUrl}/${amenity_id}`, payload)
  }

  const remove = (amenity_id: number) => {
    return del(`${baseUrl}/${amenity_id}`)
  }

  return { create, update, remove, show, index, error };
};
