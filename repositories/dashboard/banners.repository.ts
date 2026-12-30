import type {
  AdminBannerDeleteResponse,
  AdminBannerPayload,
  AdminBannerResponse,
  AdminBannersListResponse,
  AdminBannersQuery,
} from "~~/types/banner";
import type { MediaDeleteResponse, MediaMutationResponse } from "~~/types/media";

const BANNERS_PATH = "/admin/banners";

const bannerPath = (bannerId: number) => `${BANNERS_PATH}/${bannerId}`;

export const useAdminBannersRepository = () => {
  const { get, post, put, patch, del, error } = useHttp();

  const getAll = (query: AdminBannersQuery) =>
    useAPIFetch<AdminBannersListResponse>(BANNERS_PATH, {
      key: "admin-banners",
      query: computed(() => ({
        page: query.page,
        per_page: query.per_page,
      })),
      showLoading: false,
    });

  const show = (bannerId: number) =>
    get<AdminBannerResponse>(bannerPath(bannerId), { showLoading: false });

  const getById = (bannerId: number) =>
    useAPIFetch<AdminBannerResponse>(bannerPath(bannerId), {
      key: `admin-banner-${bannerId}`,
      showLoading: false,
    });

  const create = (payload: AdminBannerPayload) =>
    post<AdminBannerResponse>(BANNERS_PATH, payload);

  const update = (bannerId: number, payload: AdminBannerPayload) =>
    put<AdminBannerResponse>(bannerPath(bannerId), payload);

  const patchBanner = (bannerId: number, payload: Partial<AdminBannerPayload>) =>
    patch<AdminBannerResponse>(bannerPath(bannerId), payload);

  const destroy = (bannerId: number) =>
    del<AdminBannerDeleteResponse>(bannerPath(bannerId));

  const uploadImage = (bannerId: number, file: File) => {
    const body = new FormData();
    body.append("file", file);
    return post<MediaMutationResponse>(`${bannerPath(bannerId)}/image`, body);
  };

  const deleteImage = (bannerId: number) =>
    del<MediaDeleteResponse>(`${bannerPath(bannerId)}/image`);

  return {
    getAll,
    show,
    getById,
    create,
    update,
    patchBanner,
    destroy,
    uploadImage,
    deleteImage,
    error,
  };
};
