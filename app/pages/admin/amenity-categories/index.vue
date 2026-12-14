<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت دسته‌بندی امکانات</h1>
        <p class="mt-1 text-sm text-gray-500">فهرست دسته‌بندی‌های امکانات</p>
      </div>
      <div class="flex items-center gap-3">
        <UBadge color="primary" variant="soft" size="lg">
          {{ (meta?.total ?? categories.length).toLocaleString("fa-IR") }} دسته‌بندی
        </UBadge>
        <UButton
          icon="i-heroicons-plus"
          color="primary"
          @click="openCreateModal"
        >
          افزودن دسته‌بندی
        </UButton>
      </div>
    </div>

    <UCard :ui="{ body: '!p-0' }">
      <template #header>
        <UInput
          v-model="search"
          icon="i-heroicons-magnifying-glass"
          placeholder="جستجوی دسته‌بندی..."
          size="lg"
          class="w-full sm:max-w-xs"
        />
      </template>

      <div v-if="loading" class="flex items-center justify-center py-12">
        <UIcon
          name="i-heroicons-arrow-path"
          class="w-8 h-8 animate-spin text-primary"
        />
      </div>

      <div v-else-if="!categories.length" class="py-16 text-center space-y-3">
        <UIcon
          name="i-heroicons-inbox"
          class="w-12 h-12 mx-auto text-gray-300"
        />
        <p class="text-gray-500">دسته‌بندی‌ای یافت نشد</p>
      </div>

      <UTable v-else :data="categories" :columns="columns" class="w-full">
        <template #name-cell="{ row }">
          <span class="font-medium text-gray-900">{{ row.original.name }}</span>
        </template>

        <template #slug-cell="{ row }">
          <code
            class="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            dir="ltr"
          >
            {{ row.original.slug }}
          </code>
        </template>

        <template #sort_order-cell="{ row }">
          <span class="text-sm text-gray-700">
            {{ row.original.sort_order.toLocaleString("fa-IR") }}
          </span>
        </template>

        <template #actions-cell="{ row }">
          <div class="flex gap-2">
            <UButton
              icon="i-heroicons-pencil"
              size="sm"
              color="neutral"
              variant="soft"
              @click="openEditModal(row.original)"
            />
            <UButton
              icon="i-heroicons-trash"
              size="sm"
              color="error"
              variant="soft"
              :loading="deletingId === row.original.id"
              @click="deleteCategory(row.original.id)"
            />
          </div>
        </template>
      </UTable>

      <div
        v-if="meta && meta.last_page > 1"
        class="flex items-center justify-between gap-4 border-t border-gray-100 px-4 py-3"
      >
        <p class="text-sm text-gray-500">
          صفحه {{ meta.current_page.toLocaleString("fa-IR") }} از
          {{ meta.last_page.toLocaleString("fa-IR") }}
        </p>
        <div class="flex gap-2">
          <UButton
            icon="i-heroicons-chevron-right"
            color="neutral"
            variant="outline"
            size="sm"
            :disabled="!links?.prev"
            @click="goToPage(meta.current_page - 1)"
          >
            قبلی
          </UButton>
          <UButton
            trailing-icon="i-heroicons-chevron-left"
            color="neutral"
            variant="outline"
            size="sm"
            :disabled="!links?.next"
            @click="goToPage(meta.current_page + 1)"
          >
            بعدی
          </UButton>
        </div>
      </div>
    </UCard>

    <ClientOnly>
      <UModal
        v-model:open="isModalOpen"
        :ui="{
          content: 'max-h-[90vh] max-w-xl overflow-y-auto',
          body: 'overflow-visible',
        }"
      >
        <template #content>
          <form class="p-6 space-y-5" @submit.prevent="saveCategory">
            <h2 class="text-xl font-bold text-gray-900">
              {{ isEditing ? "ویرایش دسته‌بندی" : "ایجاد دسته‌بندی" }}
            </h2>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <UFormField label="نام دسته‌بندی" name="name" required>
                <UInput
                  v-model="formData.name"
                  placeholder="نام دسته‌بندی را وارد کنید"
                  class="w-full"
                />
              </UFormField>

              <UFormField label="اسلاگ" name="slug" required>
                <UInput
                  v-model="formData.slug"
                  dir="ltr"
                  placeholder="category-slug"
                  class="w-full"
                />
              </UFormField>

              <UFormField label="ترتیب" name="sort_order">
                <UInput
                  v-model.number="formData.sort_order"
                  type="number"
                  dir="ltr"
                  placeholder="0"
                  class="w-full"
                />
              </UFormField>
            </div>

            <div class="flex justify-end gap-3">
              <UButton
                type="button"
                color="neutral"
                variant="outline"
                @click="closeModal"
              >
                انصراف
              </UButton>
              <UButton type="submit" color="primary" :loading="isSubmitting">
                ذخیره تغییرات
              </UButton>
            </div>
          </form>
        </template>
      </UModal>
    </ClientOnly>

    <UNotifications />
  </div>
</template>

<script setup lang="ts">
import type {
  AmenityCategory,
  AmenityCategoryPayload,
} from "~~/types/amentyCategories";
import { useAmenityCategories } from "~/composables/dashboard/useAmenityCategories";

definePageMeta({ layout: "admin" });

interface TableColumn {
  accessorKey: string;
  header: string;
}

const columns: TableColumn[] = [
  { accessorKey: "name", header: "نام دسته‌بندی" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "sort_order", header: "ترتیب" },
  { accessorKey: "actions", header: "عملیات" },
];

const toast = useToast();

const {
  categories,
  meta,
  links,
  loading,
  search,
  isSubmitting,
  deletingId,
  fetchError,
  goToPage,
  createCategory,
  updateCategory,
  deleteCategory: removeCategory,
} = useAmenityCategories();

const isModalOpen = ref(false);
const editingId = ref<number | null>(null);
const formData = ref<AmenityCategory>({
  id: 0,
  name: "",
  slug: "",
  sort_order: 0,
});

const isEditing = computed(() => editingId.value !== null);

const resetForm = () => {
  formData.value = { id: 0, name: "", slug: "", sort_order: 0 };
};

const openCreateModal = () => {
  editingId.value = null;
  resetForm();
  isModalOpen.value = true;
};

const openEditModal = (category: AmenityCategory) => {
  editingId.value = category.id;  
  formData.value = { ...category};
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
  editingId.value = null;
};

watch(fetchError, (value) => {
  if (value) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت لیست دسته‌بندی‌ها",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  }
});

const saveCategory = async () => {
  if (isSubmitting.value) return;

  const name = formData.value.name.trim();
  const slug = formData.value.slug.trim();

  if (!name || !slug) {
    toast.add({
      title: "خطا",
      description: "نام و اسلاگ دسته‌بندی الزامی است.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  const payload: AmenityCategoryPayload = {
    name,
    slug,
    sort_order: Number(formData.value.sort_order) || 0,
  };

  const editing = editingId.value !== null;

  let success = false;
  if (editingId.value !== null) {
    success = await updateCategory(editingId.value, payload);
  } else {
    success = await createCategory(payload);
  }

  if (success) {
    toast.add({
      title: "خطا",
      description: "عملیات ناموفق بود. دوباره تلاش کنید.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: editing
      ? "دسته‌بندی با موفقیت ویرایش شد."
      : "دسته‌بندی با موفقیت ایجاد شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  closeModal();
};

const deleteCategory = async (id: number) => {
  if (deletingId.value !== null) return;

  const confirmed = confirm("آیا از حذف این دسته‌بندی اطمینان دارید؟");
  if (!confirmed) return;

  const success = await removeCategory(id);

  if (!success) {
    toast.add({
      title: "خطا",
      description: "خطا در حذف دسته‌بندی.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "دسته‌بندی با موفقیت حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>
