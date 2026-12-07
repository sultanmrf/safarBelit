<template>
  <div class="py-8 space-y-6">
    <div class="flex items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">مدیریت امکانات هتل‌ها</h1>
        <p class="mt-1 text-sm text-gray-500">فهرست هتل‌ها و وضعیت امکانات</p>
      </div>
      <UBadge color="primary" variant="soft" size="lg">
        {{ hotels.length }} هتل
      </UBadge>
    </div>

    <UCard :ui="{ body: '!p-0' }">
      <UTable :data="hotels" :columns="columns" class="w-full">
        <template #name-cell="{ row }">
          <span class="font-medium text-gray-900">{{ row.original.name }}</span>
        </template>

        <template #slug-cell="{ row }">
          <code class="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded" dir="ltr">
            {{ row.original.slug }}
          </code>
        </template>

        <template #isActive-cell="{ row }">
          <UBadge :color="row.original.isActive ? 'success' : 'error'" variant="soft">
            {{ row.original.isActive ? "فعال" : "غیرفعال" }}
          </UBadge>
        </template>

        <template #fs-cell="{ row }">
          <span class="text-sm text-gray-700">{{ row.original.fs }}</span>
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
            <h2 class="text-xl font-bold text-gray-900">ویرایش امکان</h2>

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

              <UFormField label="FS" name="fs">
                <UInput
                  v-model="formData.fs"
                  dir="ltr"
                  placeholder="FS-01"
                  class="w-full"
                />
              </UFormField>

              <UFormField label="وضعیت فعال" name="isActive">
                <UCheckbox v-model="formData.isActive" label="فعال" />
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
definePageMeta({ layout: "admin" });

interface AmenityRow {
  id: number;
  name: string;
  slug: string;
  isActive: boolean;
  fs: string;
}

interface TableColumn {
  accessorKey: string;
  header: string;
}

const columns: TableColumn[] = [
  { accessorKey: "name", header: "نام امکان" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "isActive", header: "وضعیت فعال" },
  { accessorKey: "fs", header: "FS" },
  { accessorKey: "actions", header: "عملیات" },
];

const toast = useToast();
const hotels = ref<AmenityRow[]>([
  { id: 1, name: "هتل اسپیناس پالاس", slug: "espinas-palace", isActive: true, fs: "FS-01" },
  { id: 2, name: "هتل پارسیان آزادی", slug: "parsian-azadi", isActive: true, fs: "FS-02" },
  { id: 3, name: "هتل هما تهران", slug: "homa-tehran", isActive: false, fs: "FS-03" },
  { id: 4, name: "هتل ویستریا", slug: "wisteria-hotel", isActive: true, fs: "FS-04" },
  { id: 5, name: "هتل بزرگ شیراز", slug: "shiraz-grand-hotel", isActive: false, fs: "FS-05" },
]);

const deletingId = ref<number | null>(null);
const editingId = ref<number | null>(null);
const isModalOpen = ref(false);
const isSubmitting = ref(false);
const formData = ref<AmenityRow>({
  id: 0,
  name: "",
  slug: "",
  isActive: true,
  fs: "",
});

const openEditModal = (amenity: AmenityRow) => {
  editingId.value = amenity.id;
  formData.value = { ...amenity };
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
  editingId.value = null;
};

const saveAmenity = async () => {
  if (isSubmitting.value || editingId.value === null) return;

  isSubmitting.value = true;
  const index = hotels.value.findIndex((item) => item.id === editingId.value);
  if (index !== -1) {
    hotels.value[index] = { ...formData.value, id: editingId.value };
  }

  toast.add({
    title: "موفقیت",
    description: "امکان با موفقیت ویرایش شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  isSubmitting.value = false;
  closeModal();
};

const deleteAmenity = (id: number) => {
  if (deletingId.value !== null) return;

  const confirmed = confirm("آیا از حذف این امکان اطمینان دارید؟");
  if (!confirmed) return;

  deletingId.value = id;
  hotels.value = hotels.value.filter((item) => item.id !== id);

  toast.add({
    title: "موفقیت",
    description: "امکان با موفقیت حذف شد.",
    color: "success",
    icon: "i-heroicons-check-circle",
  });

  deletingId.value = null;
};
</script>
