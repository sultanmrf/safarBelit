<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت امکانات</h1>
        <p class="mt-1 text-sm text-gray-500">فهرست امکانات هتل‌ها</p>
      </div>
      <div class="flex items-center gap-3">
        <UBadge color="primary" variant="soft" size="lg">
          {{ (meta?.total ?? amenities.length).toLocaleString("fa-IR") }} امکانات
        </UBadge>
        <UButton
          icon="i-heroicons-plus"
          color="primary"
          @click="openCreateModal"
        >
          ثبت امکان جدید
        </UButton>
      </div>
    </div>

    <UCard :ui="{ body: '!p-0' }">
      <template #header>
        <UInput
          v-model="search"
          icon="i-heroicons-magnifying-glass"
          placeholder="جستجوی امکان..."
          size="lg"
          class="w-full sm:max-w-xs"
        />
      </template>

      <div v-if="loading" class="flex items-center justify-center py-12">
        <DashboardLoadingDot/>
      </div>

      <div v-else-if="!amenities.length" class="py-16 text-center space-y-3">
        <UIcon
          name="i-heroicons-inbox"
          class="w-12 h-12 mx-auto text-gray-300"
        />
        <p class="text-gray-500">امکانی یافت نشد</p>
      </div>

      <UTable v-else :data="amenities" :columns="columns" class="w-full">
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

        <template #category-cell="{ row }">
          <span class="text-sm text-gray-700">
            {{ row.original.category.name }}
          </span>
        </template>

        <template #is_active-cell="{ row }">
          <UBadge
            :color="row.original.is_active ? 'success' : 'neutral'"
            variant="soft"
            size="sm"
          >
            {{ row.original.is_active ? "فعال" : "غیرفعال" }}
          </UBadge>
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
              @click="deleteAmenity(row.original.id)"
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
          <form class="p-6 space-y-5" @submit.prevent="saveAmenity">
            <h2 class="text-xl font-bold text-gray-900">
              {{ isEditing ? "ویرایش امکان" : "ثبت امکان جدید" }}
            </h2>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <UFormField label="نام امکان" name="name" required>
                <UInput
                  v-model="formData.name"
                  placeholder="نام امکان را وارد کنید"
                  class="w-full"
                />
              </UFormField>

              <UFormField label="اسلاگ" name="slug" required>
                <UInput
                  v-model="formData.slug"
                  dir="ltr"
                  placeholder="amenity-slug"
                  class="w-full"
                />
              </UFormField>

              <UFormField label="دسته‌بندی" name="amenity_category_id" required>
                <USelect
                  v-model="formData.amenity_category_id"
                  :items="categoryOptions"
                  value-key="value"
                  label-key="label"
                  placeholder="انتخاب دسته‌بندی"
                  class="w-full"
                />
              </UFormField>

              <UFormField label="وضعیت فعال" name="is_active">
                <UCheckbox v-model="formData.is_active" label="فعال" />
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
import type { TableColumn } from "@nuxt/ui";
import type { Amenities, AmenitiesPayload } from "~~/types/amenities";
import { useAmenties } from "~/composables/dashboard/useAmenties";

definePageMeta({ layout: "admin" });

const columns: TableColumn<Amenities>[] = [
  { accessorKey: "name", header: "نام امکان" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "category", header: "دسته‌بندی" },
  { accessorKey: "is_active", header: "وضعیت" },
  { accessorKey: "actions", header: "عملیات" },
];

const toast = useToast();

const {
  amenities,
  categoryOptions,
  meta,
  links,
  loading,
  search,
  isSubmitting,
  deletingId,
  fetchError,
  goToPage,
  createAmenity,
  updateAmenity,
  deleteAmenity: removeAmenity,
} = useAmenties();

const isModalOpen = ref(false);
const editingId = ref<number | null>(null);
const formData = ref<AmenitiesPayload>({
  amenity_category_id: 0,
  name: "",
  slug: "",
  is_active: true,
});

const isEditing = computed(() => editingId.value !== null);

const resetForm = () => {
  formData.value = {
    amenity_category_id: 0,
    name: "",
    slug: "",
    is_active: true,
  };
};

const openCreateModal = () => {
  editingId.value = null;
  resetForm();
  isModalOpen.value = true;
};

const openEditModal = (amenity: Amenities) => {
  editingId.value = amenity.id;
  formData.value = {
    amenity_category_id: amenity.category.id,
    name: amenity.name,
    slug: amenity.slug,
    is_active: amenity.is_active,
  };
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
  editingId.value = null;
};

watch(fetchError, (value) => {
  debugger;
  if (value) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت لیست امکانات",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  }
});

const saveAmenity = async () => {
  if (isSubmitting.value) return;

  const name = formData.value.name.trim();
  const slug = formData.value.slug.trim();

  if (!name || !slug || !formData.value.amenity_category_id) {
    toast.add({
      title: "خطا",
      description: "نام، اسلاگ و دسته‌بندی الزامی است.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  const payload: AmenitiesPayload = {
    amenity_category_id: Number(formData.value.amenity_category_id),
    name,
    slug,
    is_active: formData.value.is_active,
  };

  const editing = editingId.value !== null;

  let success = false;
  if (editingId.value !== null) {
    success = await updateAmenity(editingId.value, payload);
  } else {
    success = await createAmenity(payload);
  }

  if (!success) {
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
      ? "امکان با موفقیت ویرایش شد."
      : "امکان با موفقیت ثبت شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  closeModal();
};

const deleteAmenity = async (id: number) => {
  if (deletingId.value !== null) return;

  const confirmed = confirm("آیا از حذف این امکان اطمینان دارید؟");
  if (!confirmed) return;

  const success = await removeAmenity(id);

  if (!success) {
    toast.add({
      title: "خطا",
      description: "خطا در حذف امکان.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "امکان با موفقیت حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
};
</script>