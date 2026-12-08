
<template>
  <div class="py-8 space-y-6">
    <div class="flex items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">مدیریت امکانات</h1>
        </div>

        <UButton
          icon="i-heroicons-plus"
          color="primary"
          @click="openCreateModal"
        >
          ثبت امکان جدید
        </UButton>
      </div>

      <UBadge color="primary" variant="soft" size="lg">
        {{ amenities.length }} امکانات
      </UBadge>
    </div>

    <UCard :ui="{ body: '!p-0' }">
      <UTable :data="amenities" :columns="columns" class="w-full">
        <template #name-cell="{ row }">
          <span class="font-medium text-gray-900">
            {{ row.original.name }}
          </span>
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
            <h2 class="text-xl font-bold text-gray-900">
              {{ isEditing ? "ویرایش امکان" : "ثبت امکان جدید" }}
            </h2>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <UFormField label="نام امکان" name="name" required>
                <UInput
                  v-model="formData.name"
                  size="xl"
                  placeholder="نام امکان را وارد کنید"
                  class="w-full"
                />
              </UFormField>

              <UFormField label="اسلاگ" name="slug" required>
                <UInput
                  v-model="formData.slug"
                  dir="ltr"
                  size="xl"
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

              <UButton
                type="submit"
                color="primary"
                :loading="isSubmitting"
              >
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
import type { Amenities } from "~~/types/amenities";
import { useAmenties } from "~/composables/dashboard/useAmenties";

definePageMeta({ layout: "admin" });

const columns: TableColumn<Amenities>[] = [
  { accessorKey: "name", header: "نام امکان" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "category", header: "دسته‌بندی" },
  { accessorKey: "actions", header: "عملیات" },
];

const {
  amenities,
  categoryOptions,
  deletingId,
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
} = useAmenties();

onMounted(fetchAmenities);
</script>
