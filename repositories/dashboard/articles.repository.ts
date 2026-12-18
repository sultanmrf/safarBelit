import type { MediaDeleteResponse, MediaMutationResponse } from "~~/types/media";

export const useArticlesRepository = () => {
  const { post, del, error } = useHttp();
  const config = useRuntimeConfig();

  const contentMediaBase = (articleId: number) =>
    `${config.public.apiBase}/admin/articles/${articleId}/content-media`;

  const uploadContentMedia = (articleId: number, file: File) => {
    const body = new FormData();
    body.append("file", file);

    return post<MediaMutationResponse>(contentMediaBase(articleId), body);
  };

  const deleteContentMedia = (articleId: number, mediaId: number) => {
    return del<MediaDeleteResponse>(
      `${contentMediaBase(articleId)}/${mediaId}`,
    );
  };

  return {
    uploadContentMedia,
    deleteContentMedia,
    error,
  };
};