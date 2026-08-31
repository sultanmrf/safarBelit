import type { Comment } from "~~/types/hotel";

export const useCommentRepository = () => {
  const { useGet } = useApi();

  const getAll = () => useGet<Comment[]>("/comments", { showLoading: false });

  const getByHotel = (slug: string) => useGet<Comment[]>(`/hotels/${slug}/comments`, { showLoading: false });

  const getByBlog = (slug: string) => useGet<Comment[]>(`/blogs/${slug}/comments`, { showLoading: false });

  return { getAll, getByHotel, getByBlog};
};
