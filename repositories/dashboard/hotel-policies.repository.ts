import type {
  HotelPolicyPayload,
  HotelPoliciesListResponse,
  HotelPolicyResponse,
  HotelPolicyDeleteResponse,
} from "~~/types/hotel/admin-policies";

const policiesPath = (hotelId: number) =>
  `/admin/hotels/${hotelId}/policies`;

export const useHotelPoliciesRepository = () => {
  const { get, post, put, patch, del, error } = useHttp();
  const path = policiesPath;
  const list = (hotelId: number, page = 1) =>
    get<HotelPoliciesListResponse>(path(hotelId), {
      params: { page },
      showLoading: false,
    });

  const show = (hotelId: number, id: number) =>
    get<HotelPolicyResponse>(`${path(hotelId)}/${id}`, { showLoading: false });

  const create = (hotelId: number, payload: HotelPolicyPayload) =>
    post<HotelPolicyResponse>(path(hotelId), payload);

  const update = (hotelId: number, id: number, payload: Partial<HotelPolicyPayload>) =>
    put<HotelPolicyResponse>(`${path(hotelId)}/${id}`, payload);

  const patchPolicy = (hotelId: number, id: number, payload: Partial<HotelPolicyPayload>) =>
    patch<HotelPolicyResponse>(`${path(hotelId)}/${id}`, payload);

  const destroy = (hotelId: number, id: number) =>
    del<HotelPolicyDeleteResponse>(`${path(hotelId)}/${id}`);

  return { list, show, create, update, patchPolicy, destroy, error };
};
