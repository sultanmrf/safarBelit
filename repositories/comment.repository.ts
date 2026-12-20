import type { Comment } from "~~/types/comment";

export const useCommentRepository = () => {
  const getAll = () => {
    return useAPIFetch<Comment[]>("/comments", {
      key: "comments",
      showLoading: false,
    });
  };

  const getByHotel = (slug: string) => {
    return useAPIFetch<Comment[]>(`/hotels/${slug}/comments`, {
      key: `hotels-${slug}-comments`,
      showLoading: false,
    });
  };

  const getByBlog = (slug: string) => {
    return useAPIFetch<Comment[]>(`/blogs/${slug}/comments`, {
      key: `blogs-${slug}-comments`,
      showLoading: false,
    });
  };
  return { getAll, getByHotel, getByBlog };
};
