<template>
  <div class="py-8 space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-2xl font-bold text-gray-900">{{ title }}</h1>
      <div class="flex gap-2">
        <UButton color="neutral" variant="outline" to="/admin/management">بخش‌های مدیریت</UButton>
        <UButton icon="i-heroicons-plus" :disabled="loading || isSubmitting" @click="openForm()">افزودن</UButton>
      </div>
    </div>
    <UCard>
      <div v-if="loading" class="flex justify-center py-12"><DashboardLoadingDot /></div>
      <div v-else-if="listError" class="space-y-3 text-center py-8">
        <UAlert color="error" :title="listError" />
        <UButton variant="soft" @click="fetchCategories()">تلاش مجدد</UButton>
      </div>
      <p v-else-if="!categories.length" class="py-8 text-center text-gray-500">موردی ثبت نشده است</p>
      <UTable v-else :data="categories" :columns="columns" class="w-full">
        <template #slug-cell="{ row }"><span dir="ltr">{{ row.original.slug }}</span></template>
        <template #is_active-cell="{ row }">
          <UBadge :color="row.original.is_active ? 'success' : 'neutral'" variant="soft">{{ row.original.is_active ? "فعال" : "غیرفعال" }}</UBadge>
        </template>
        <template #actions-cell="{ row }">
          <div class="flex gap-2">
            <UButton icon="i-heroicons-pencil" color="neutral" variant="soft" size="sm" aria-label="ویرایش" :disabled="isSubmitting" @click="openForm(row.original)" />
            <UButton icon="i-heroicons-trash" color="error" variant="soft" size="sm" aria-label="حذف" :disabled="isSubmitting" @click="removeCategory(row.original.id)" />
          </div>
        </template>
      </UTable>
      <div v-if="meta && meta.last_page > 1" class="flex justify-center pt-4">
        <UPagination v-model:page="page" :total="meta.total" :items-per-page="meta.per_page" :disabled="loading || isSubmitting" />
      </div>
    </UCard>
    <UModal v-model:open="formOpen" :title="editingId === null ? 'افزودن' : 'ویرایش'">
      <template #body>
        <form class="space-y-4" @submit.prevent="onSubmit">
          <UFormField label="نام" name="name" required :error="nameError">
            <UInput v-model="name" class="w-full" />
          </UFormField>
          <UFormField label="اسلاگ" name="slug" required :error="slugError">
            <UInput v-model="slug" dir="ltr" class="w-full" />
          </UFormField>
          <UFormField label="ترتیب نمایش" name="sort_order" :error="sortOrderError">
            <UInput v-model.number="sortOrder" type="number" min="0" dir="ltr" class="w-full" />
          </UFormField>
          <UCheckbox v-model="isActive" label="فعال باشد" />
          <div class="flex justify-end gap-2">
            <UButton color="neutral" variant="outline" :disabled="isSubmitting" @click="formOpen = false">انصراف</UButton>
            <UButton type="submit" :loading="isSubmitting">ذخیره</UButton>
          </div>
        </form>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import { useField, useForm } from "vee-validate";
import type { AdminCategory, AdminCategoryPayload, AdminCategoryResource } from "~~/types/admin-category";
import { useAdminCategories } from "~/composables/dashboard/useAdminCategories";
import { adminCategorySchema } from "~/validation/admin-category.schema";

const props = defineProps<{ resource: AdminCategoryResource; title: string }>();
const toast = useToast();
const { categories, meta, page, loading, isSubmitting, listError, mutationError, fetchCategories, saveCategory, deleteCategory } = useAdminCategories(props.resource);

const columns: TableColumn<AdminCategory>[] = [
  { accessorKey: "name", header: "نام" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "sort_order", header: "ترتیب نمایش" },
  { accessorKey: "is_active", header: "وضعیت" },
  { accessorKey: "actions", header: "عملیات" },
];

const formOpen = ref(false);
const editingId = ref<number | null>(null);
const { handleSubmit, resetForm } = useForm<AdminCategoryPayload>({ validationSchema: adminCategorySchema });
const { value: name, errorMessage: nameError } = useField<string>("name");
const { value: slug, errorMessage: slugError } = useField<string>("slug");
const { value: sortOrder, errorMessage: sortOrderError } = useField<number>("sort_order");
const { value: isActive } = useField<boolean>("is_active");

const openForm = (category?: AdminCategory) => {
  editingId.value = category?.id ?? null;
  resetForm({ values: {
    name: category?.name ?? "",
    slug: category?.slug ?? "",
    sort_order: category?.sort_order ?? 0,
    is_active: category?.is_active ?? true,
  } });
  formOpen.value = true;
};

const onSubmit = handleSubmit(async (values) => {
  if (isSubmitting.value) return;
  if (!await saveCategory(editingId.value, values)) {
    toast.add({ title: "خطا", description: mutationError.value ?? "ذخیره ناموفق بود", color: "error" });
    return;
  }
  formOpen.value = false;
  toast.add({ title: "موفقیت", description: "اطلاعات ذخیره شد", color: "success" });
});

const removeCategory = async (id: number) => {
  if (isSubmitting.value || !confirm("آیا از حذف این مورد اطمینان دارید؟")) return;
  if (!await deleteCategory(id)) {
    toast.add({ title: "خطا", description: mutationError.value ?? "حذف ناموفق بود", color: "error" });
    return;
  }
  toast.add({ title: "موفقیت", description: "مورد حذف شد", color: "success" });
};
</script>
