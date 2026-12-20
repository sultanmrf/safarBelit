import type { HotelFilters } from "~~/types/filter";
import type {
  HotelDetailResponse,
  HotelsListResponse,
  HotelsPublicQuery,
} from "~~/types/hotel/public";
import { mapHotelFiltersToPublicQuery } from "~/utils/mappers/hotelLegacy.mapper";

const HOTELS_PATH = "/hotels";

function buildPublicParams(
  query: HotelsPublicQuery = {},
): HotelsPublicQuery {
  const params: HotelsPublicQuery = {};

  const search = query.q?.trim();
  if (search) {
    params.q = search;
  }

  if (query.city_id !== undefined) {
    params.city_id = query.city_id;
  }

  if (query.hotel_type_id !== undefined) {
    params.hotel_type_id = query.hotel_type_id;
  }

  if (query.star_rating !== undefined) {
    params.star_rating = query.star_rating;
  }

  if (query.is_hunt !== undefined) {
    params.is_hunt = query.is_hunt;
  }

  if (query.meal_plan) {
    params.meal_plan = query.meal_plan;
  }

  if (query.min_price !== undefined) {
    params.min_price = query.min_price;
  }

  if (query.max_price !== undefined) {
    params.max_price = query.max_price;
  }

  if (query.check_in) {
    params.check_in = query.check_in;
  }

  if (query.check_out) {
    params.check_out = query.check_out;
  }

  if (query.sort_by) {
    params.sort_by = query.sort_by;
  }

  if (query.page !== undefined) {
    params.page = query.page;
  }

  if (query.per_page !== undefined) {
    params.per_page = query.per_page;
  }

  return params;
}

export const useHotelRepository = () => {
  const { get } = useHttp();

  const getAll = () => {
    return useAPIFetch<HotelsListResponse>(HOTELS_PATH, {
      key: "hotels",
      query: buildPublicParams(),
      showLoading: false,
    });
  };

  const getBySlug = (slug: string) => {
    return useAPIFetch<HotelDetailResponse>(`${HOTELS_PATH}/${slug}`, {
      key: `hotel-${slug}`,
      showLoading: false,
    });
  };

  const filter = (filters: HotelFilters = {}) => {
    const query = mapHotelFiltersToPublicQuery(filters);
    return get<HotelsListResponse>(HOTELS_PATH, {
      params: buildPublicParams(query),
      showLoading: false,
    });
  };

  const fetchList = (query: HotelsPublicQuery = {}) => {
    return get<HotelsListResponse>(HOTELS_PATH, {
      params: buildPublicParams(query),
      showLoading: false,
    });
  };

  const fetchBySlug = (slug: string) => {
    return get<HotelDetailResponse>(`${HOTELS_PATH}/${slug}`, {
      showLoading: false,
    });
  };

  return {
    getAll,
    getBySlug,
    filter,
    fetchList,
    fetchBySlug,
  };
};