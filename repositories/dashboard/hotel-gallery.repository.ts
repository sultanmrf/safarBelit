import type {
  GalleryMediaDeleteResponse,
  GalleryMediaListResponse,
  GalleryMediaResponse,
  GalleryMediaUploadResponse,
  GalleryReorderItem,
  GalleryReorderResponse,
} from "~~/types/hotel-gallery";

const hotelGalleryMediaPath = (hotelId: number) =>
  `/admin/hotels/${hotelId}/gallery/media`;

const hotelGalleryMediaItemPath = (hotelId: number, mediaId: number) =>
  `${hotelGalleryMediaPath(hotelId)}/${mediaId}`;

export const useHotelGalleryRepository = () => {
  const { get, post, put, patch, del, error } = useHttp();

  const reorder = (hotelId: number, media: GalleryReorderItem[]) => {
    return put<GalleryReorderResponse>(
      `${hotelGalleryMediaPath(hotelId)}/order`,
      { media },
      { showLoading: false },
    );
  };

  const list = (hotelId: number, page = 1) => {
    return get<GalleryMediaListResponse>(hotelGalleryMediaPath(hotelId), {
      params: { page },
      showLoading: false,
    });
  };

  const uploadImages = (
    hotelId: number,
    galleryCategoryId: number,
    files: File[],
  ) => {
    const body = new FormData();

    body.append("gallery_category_id", String(galleryCategoryId));

    files.forEach((file) => {
      body.append("files[]", file);
    });

    return post<GalleryMediaUploadResponse>(hotelGalleryMediaPath(hotelId), body, {
      showLoading: false,
    });
  };

  const uploadSingleImage = (
    hotelId: number,
    galleryCategoryId: number,
    file: File,
  ) => {
    const body = new FormData();
    body.append("gallery_category_id", String(galleryCategoryId));
    body.append("file", file);

    return post<GalleryMediaUploadResponse>(hotelGalleryMediaPath(hotelId), body, {
      showLoading: false,
    });
  };

  const detach = (hotelId: number, mediaId: number) => {
    return del<GalleryMediaDeleteResponse>(hotelGalleryMediaItemPath(hotelId, mediaId), {
      showLoading: false,
    });
  };

  const deleteUnused = (mediaId: number) => {
    return del<GalleryMediaDeleteResponse>(
      `/admin/gallery/media/${mediaId}`,
      { showLoading: false },
    );
  };

  const updateCategory = (
    hotelId: number,
    mediaId: number,
    galleryCategoryId: number | null,
  ) => {
    return patch<GalleryMediaResponse>(
      `${hotelGalleryMediaItemPath(hotelId, mediaId)}/category`,
      { gallery_category_id: galleryCategoryId },
      { showLoading: false },
    );
  };

  const remove = (hotelId: number, mediaId: number) => {
    return del<GalleryMediaDeleteResponse>(hotelGalleryMediaItemPath(hotelId, mediaId), {
      showLoading: false,
    });
  };

  return {
    list,
    reorder,
    uploadImages,
    uploadSingleImage,
    detach,
    deleteUnused,
    updateCategory,
    remove,
    error,
  };
};
