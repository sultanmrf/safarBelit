import { defineStore } from "pinia";
import type { Comment } from "~~/types/comment";

export const useCommentStore = defineStore("comment", () => {
  const comments = ref<Comment[]>([]);
  const pending = ref(false);
  const error = ref<string | null>(null);

  const setComment = (data: Comment[]) => (hotels.value = data);

  return {
    comments,
    pending,
    error,
    setComment,
    };
});
