export const useComment = () => {
  const store = useCommentStore();
  const repo = useCommentRepository();

  const { comments, error } = storeToRefs(store);

  const fetchAllComments = async () => {
    store.error = null;

    try {
      const { data, error: fetchError } = await repo.getAll();

      if (fetchError.value) {
        store.setComment([]);
        store.error =
          fetchError.value?.message ?? "خطا در دریافت لیست نظرات";

        return;
      }

      store.setComment(data.value ?? []);
    } catch (err: any) {
      store.setComment([]);
      store.error =
        err?.message ?? "خطا در دریافت لیست نظرات";
    }
  };

  const fetchHotelComments = async (slug: string) => {
    store.error = null;

    try {
      const { data, error: fetchError } =
        await repo.getByHotel(slug);

      if (fetchError.value) {
        store.setComment([]);
        store.error =
          fetchError.value?.message ??
          "خطا در دریافت نظرات هتل";

        return;
      }

      store.setComment(data.value ?? []);
    } catch (err: any) {
      store.setComment([]);
      store.error =
        err?.message ?? "خطا در دریافت نظرات هتل";
    }
  };

  const fetchBlogComments = async (slug: string) => {
    store.error = null;

    try {
      const { data, error: fetchError } =
        await repo.getByBlog(slug);

      if (fetchError.value) {
        store.setComment([]);
        store.error =
          fetchError.value?.message ??
          "خطا در دریافت نظرات مقاله";

        return;
      }

      store.setComment(data.value ?? []);
    } catch (err: any) {
      store.setComment([]);
      store.error =
        err?.message ?? "خطا در دریافت نظرات مقاله";
    }
  };

  return {
    comments,
    error,

    fetchAllComments,
    fetchHotelComments,
    fetchBlogComments,
  };
};