import type {
  GalleryCategoriesListResponse,
  GalleryCategoryDeleteResponse,
  GalleryCategoryPayload,
  GalleryCategoryResponse,
} from "~~/types/gallery-category";

const GALLERY_CATEGORIES_PATH = "/admin/gallery/categories";

const galleryCategoryPath = (categoryId: number) =>
  `${GALLERY_CATEGORIES_PATH}/${categoryId}`;

export const useGalleryCategoriesRepository = () => {
  const { get, post, put, del, error } = useHttp();

  const getAll = () => {
    return useAPIFetch<GalleryCategoriesListResponse>(
      GALLERY_CATEGORIES_PATH,
      {
        key: "gallery-categories",
        showLoading: false,
      },
    );
  };

  const show = (categoryId: number) =>
    get<GalleryCategoryResponse>(galleryCategoryPath(categoryId), {
      showLoading: false,
    });

  const create = (payload: GalleryCategoryPayload) =>
    post<GalleryCategoryResponse>(
      GALLERY_CATEGORIES_PATH,
      payload as Record<string, unknown>,
    );

  const update = (categoryId: number, payload: GalleryCategoryPayload) =>
    put<GalleryCategoryResponse>(
      galleryCategoryPath(categoryId),
      payload as Record<string, unknown>,
    );

  const remove = (categoryId: number) =>
    del<GalleryCategoryDeleteResponse>(galleryCategoryPath(categoryId));

  return {
    getAll,
    show,
    create,
    update,
    delete: remove,
    error,
  };
};
