import type {
  Amenities,
  AmenitiesPayload,
  AmenityCategory,
} from "~~/types/amenities";

import { useAmentiesRepository } from "~~/repositories/dashboard/amenties.repository";

const createDefaultPayload = (): AmenitiesPayload => ({
  amenity_category_id: 0,
  name: "",
  slug: "",
  is_active: true,
});

export function useAmenties() {
  const toast = useToast();

  const repo = useAmentiesRepository();

  const amenities = ref<Amenities[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchAmenities = async () => {
    loading.value = true;
    error.value = null;

    const data = await repo.index();

    if (data) {
      amenities.value = data;
    } else {
      amenities.value = [];
      const apiError = repo.error.value as { message?: string } | null;
      error.value = apiError?.message ?? "خطا در دریافت لیست امکانات";
    }

    loading.value = false;
  };

  const categories = ref<AmenityCategory[]>([
    {
      id: 1,
      name: "امکانات عمومی",
      slug: "general-facilities",
      sort_order: 1,
    },
    {
      id: 2,
      name: "امکانات تفریحی",
      slug: "recreational-facilities",
      sort_order: 2,
    },
    {
      id: 3,
      name: "امکانات پذیرایی",
      slug: "food-facilities",
      sort_order: 3,
    },
  ]);

  const categoryOptions = computed(() =>
    categories.value.map((category) => ({
      label: category.name,
      value: category.id,
    })),
  );

  const deletingId = ref<number | null>(null);
  const editingId = ref<number | null>(null);
  const isModalOpen = ref(false);
  const isSubmitting = ref(false);
  const formData = ref<AmenitiesPayload>(createDefaultPayload());

  const isEditing = computed(() => editingId.value !== null);

  const resolveCategory = () =>
    categories.value.find(
      (category) => category.id === formData.value.amenity_category_id,
    );

  const openCreateModal = () => {
    editingId.value = null;
    formData.value = createDefaultPayload();
    isModalOpen.value = true;
  };

  const openEditModal = (amenity: Amenities) => {
    editingId.value = amenity.id;
    formData.value = {
      amenity_category_id: amenity.category.id,
      name: amenity.name,
      slug: amenity.slug,
      is_active: true,
    };
    isModalOpen.value = true;
  };

  const closeModal = () => {
    isModalOpen.value = false;
    editingId.value = null;
    formData.value = createDefaultPayload();
  };

  const validate = (): boolean => {
    if (!formData.value.name.trim()) {
      toast.add({
        title: "خطا",
        description: "نام امکان الزامی است.",
        color: "error",
      });
      return false;
    }

    if (!formData.value.slug.trim()) {
      toast.add({
        title: "خطا",
        description: "اسلاگ الزامی است.",
        color: "error",
      });
      return false;
    }

    if (!resolveCategory()) {
      toast.add({
        title: "خطا",
        description: "دسته‌بندی را انتخاب کنید.",
        color: "error",
      });
      return false;
    }

    return true;
  };

  const saveAmenity = async () => {
    if (isSubmitting.value || !validate()) return;

    const category = resolveCategory();
    if (!category) return;

    isSubmitting.value = true;

    try {
      if (editingId.value === null) {
        const nextId = amenities.value.length
          ? Math.max(...amenities.value.map((amenity) => amenity.id)) + 1
          : 1;

        amenities.value.unshift({
          id: nextId,
          name: formData.value.name.trim(),
          slug: formData.value.slug.trim(),
          category,
        });

        toast.add({
          title: "موفقیت",
          description: "امکان با موفقیت ثبت شد.",
          color: "success",
          icon: "i-heroicons-check-circle",
        });
      } else {
        const targetIndex = amenities.value.findIndex(
          (amenity) => amenity.id === editingId.value,
        );

        if (targetIndex !== -1) {
          amenities.value[targetIndex] = {
            ...amenities.value[targetIndex]!,
            name: formData.value.name.trim(),
            slug: formData.value.slug.trim(),
            category,
          };
        }

        toast.add({
          title: "موفقیت",
          description: "امکان با موفقیت ویرایش شد.",
          color: "success",
          icon: "i-heroicons-check-circle",
        });
      }

      closeModal();
    } catch {
      toast.add({
        title: "خطا",
        description: "ذخیره امکان انجام نشد.",
        color: "error",
      });
    } finally {
      isSubmitting.value = false;
    }
  };

  const deleteAmenity = async (id: number) => {
    if (deletingId.value !== null) return;

    const confirmed = confirm("آیا از حذف این امکان اطمینان دارید؟");
    if (!confirmed) return;

    deletingId.value = id;

    try {
      amenities.value = amenities.value.filter(
        (amenity) => amenity.id !== id,
      );

      toast.add({
        title: "موفقیت",
        description: "امکان با موفقیت حذف شد.",
        color: "success",
        icon: "i-heroicons-check-circle",
      });
    } catch {
      toast.add({
        title: "خطا",
        description: "حذف امکان انجام نشد.",
        color: "error",
      });
    } finally {
      deletingId.value = null;
    }
  };

  return {
    amenities,
    loading,
    error,
    categories,
    categoryOptions,
    deletingId,
    editingId,
    isModalOpen,
    isSubmitting,
    isEditing,
    formData,
    fetchAmenities,
    openCreateModal,
    openEditModal,
    closeModal,
    saveAmenity,
    deleteAmenity,
  };
}
