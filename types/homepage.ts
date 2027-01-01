import type { City } from "~~/types/cities";
import type { HotelListItem } from "~~/types/hotel/public";
import type { MediaResource } from "~~/types/media";

export interface HomepageBanner {
  id: number;
  placement: string;
  link_url: string | null;
  image: MediaResource | null;
}

export type HomepageCity = Pick<City, "id" | "name" | "slug" | "short_description" | "featured_image">;

export interface HomepageData {
  banners: HomepageBanner[];
  featured_cities: HomepageCity[];
  featured_hotels: HotelListItem[];
}

export interface HomepageResponse {
  data: HomepageData;
  message: string;
}
