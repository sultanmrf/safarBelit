import type { MediaMutationResponse } from "~~/types/media";
import type { SeoOwnerType } from "~~/types/seo";

/** انواعی که تصویر OG از مسیر featured-image مالک + PUT og_image_id تنظیم می‌شود */
export type SeoFeaturedImageOwnerType = Exclude<
  SeoOwnerType,
  "static_page" | "article"
>;

const adminSegmentByType: Record<SeoFeaturedImageOwnerType, string> = {
  city: "cities",
  province: "provinces",
  hotel: "hotels",
  landing: "landings",
  attraction: "attractions",
};

export const useSeoOwnerMediaRepository = () => {
  const { post, error } = useHttp();
  const config = useRuntimeConfig();

  const uploadFeaturedImage = (
    type: SeoFeaturedImageOwnerType,
    ownerId: number,
    file: File,
  ) => {
    const segment = adminSegmentByType[type];
    const url = `${config.public.apiBase}/admin/${segment}/${ownerId}/featured-image`;
    const body = new FormData();
    body.append("file", file);

    return post<MediaMutationResponse>(url, body);
  };

  return {
    uploadFeaturedImage,
    error,
  };
};