import type {
  HotelCustomFaqPayload,
  HotelCustomFaqsListResponse,
  HotelCustomFaqResponse,
  HotelCustomFaqDeleteResponse,
} from "~~/types/hotel/admin-faqs";

const faqsPath = (hotelId: number) =>
  `/admin/faqs/hotel/${hotelId}`;

export const useHotelFaqsRepository = () => {
  const { get, post, patch, del, error } = useHttp();
  const path = faqsPath;

  const list = (hotelId: number) =>
    get<HotelCustomFaqsListResponse>(path(hotelId), {
      showLoading: false,
    });

  const create = (hotelId: number, payload: HotelCustomFaqPayload) =>
    post<HotelCustomFaqResponse>(`${path(hotelId)}/custom`, payload);

  const update = (hotelId: number, id: number, payload: Partial<HotelCustomFaqPayload>) =>
    patch<HotelCustomFaqResponse>(`${path(hotelId)}/custom/${id}`, payload);

  const destroy = (hotelId: number, id: number) =>
    del<HotelCustomFaqDeleteResponse>(`${path(hotelId)}/custom/${id}`);

  return { list, create, update, destroy, error };
};
