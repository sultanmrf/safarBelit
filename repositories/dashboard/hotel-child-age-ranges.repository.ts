import type {
  ChildAgeRangePayload,
  ChildAgeRangesListResponse,
  ChildAgeRangeResponse,
  ChildAgeRangeDeleteResponse,
} from "~~/types/hotel/admin-child-age-ranges";

const ageRangesPath = (hotelId: number) =>
  `/admin/hotels/${hotelId}/child-age-ranges`;

export const useChildAgeRangesRepository = () => {
  const { get, post, put, patch, del, error } = useHttp();
  const path = ageRangesPath;
  const list = (hotelId: number, page = 1) =>
    get<ChildAgeRangesListResponse>(path(hotelId), {
      params: { page, per_page: 20 },
      showLoading: false,
    });

  const show = (hotelId: number, id: number) =>
    get<ChildAgeRangeResponse>(`${path(hotelId)}/${id}`, { showLoading: false });

  const create = (hotelId: number, payload: ChildAgeRangePayload) =>
    post<ChildAgeRangeResponse>(path(hotelId), payload);

  const update = (hotelId: number, id: number, payload: Partial<ChildAgeRangePayload>) =>
    put<ChildAgeRangeResponse>(`${path(hotelId)}/${id}`, payload);

  const patchAgeRange = (hotelId: number, id: number, payload: Partial<ChildAgeRangePayload>) =>
    patch<ChildAgeRangeResponse>(`${path(hotelId)}/${id}`, payload);

  const destroy = (hotelId: number, id: number) =>
    del<ChildAgeRangeDeleteResponse>(`${path(hotelId)}/${id}`);

  return { list, show, create, update, patchAgeRange, destroy, error };
};
