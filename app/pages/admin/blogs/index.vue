<template>
  <div class="py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">مدیریت مقالات</h1>
      <UButton
        icon="i-heroicons-plus"
        color="primary"
        @click="navigateTo('/admin/blogs/create')"
      >
        افزودن مقاله جدید
      </UButton>
    </div>

    <UCard class="mb-6" :ui="{ body: '!p-0' }">
      <template #header>
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div
              class="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-500"
            >
              <UIcon name="i-heroicons-funnel" class="w-5 h-5" />
            </div>
            <h2 class="font-semibold text-gray-500 text-lg">جستجوی مقالات</h2>
          </div>

          <div class="flex items-center gap-3">
            <UBadge
              v-if="activeFilterCount"
              color="primary"
              variant="soft"
              size="sm"
            >
              {{ activeFilterCount }} فیلتر فعال
            </UBadge>

            <UButton
              icon="i-heroicons-funnel"
              :trailing-icon="isFilterOpen ? 'i-heroicons-chevron-up' : 'i-heroicons-chevron-down'"
              color="neutral"
              variant="soft"
              size="sm"
              @click="isFilterOpen = !isFilterOpen"
            >
              فیلتر
            </UButton>
          </div>
        </div>
      </template>

      <UCollapsible v-model:open="isFilterOpen" :unmount-on-hide="false">
        <template #content>
          <div class="p-4 sm:p-6">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <UFormField label="جستجو" name="filter-search">
                <UInput
                  v-model="filterSearch"
                  icon="i-heroicons-magnifying-glass"
                  placeholder="جستجوی عنوان یا اسلاگ..."
                  class="w-full"
                  size="lg"
                />
              </UFormField>

              <UFormField label="دسته‌بندی" name="filter-category">
                <USelect
                  v-model="filterCategory"
                  :items="categoryFilterItems"
                  icon="i-heroicons-tag"
                  placeholder="انتخاب دسته..."
                  class="w-full"
                  size="lg"
                />
              </UFormField>

            </div>

            <div
              class="flex items-center justify-between mt-5 pt-4 border-t border-gray-100 dark:border-gray-800"
            >
              <p class="text-sm text-gray-500">
                {{ filteredBlogs.length.toLocaleString("fa-IR") }} مقاله یافت شد
              </p>
              <UButton
                v-if="activeFilterCount"
                icon="i-heroicons-x-mark"
                color="neutral"
                variant="outline"
                size="sm"
                @click="clearFilters"
              >
                پاکسازی فیلترها
              </UButton>
            </div>
          </div>
        </template>
      </UCollapsible>
    </UCard>

    <div v-if="loading" class="flex justify-center items-center py-12">
      <UIcon
        name="i-heroicons-arrow-path"
        class="w-8 h-8 animate-spin text-primary"
      />
    </div>

    <div v-else-if="!filteredBlogs.length" class="py-24 text-center space-y-4">
      <UIcon name="i-heroicons-inbox" class="w-12 h-12 mx-auto text-gray-300" />
      <p class="text-gray-500">مقاله‌ای با این مشخصات یافت نشد</p>
      <UButton
        color="neutral"
        variant="outline"
        size="sm"
        @click="clearFilters"
      >
        پاکسازی فیلترها
      </UButton>
    </div>

    <UTable v-else :data="filteredBlogs" :columns="columns" class="w-full bg-white rounded-xl border border-gray-100">
      <template #thumbnail-cell="{ row }">
        <img
          :src="row.original.thumbnail"
          :alt="row.original.title"
          class="w-16 h-16 object-cover rounded"
          loading="lazy"
        />
      </template>

      <template #slug-cell="{ row }">
        <code class="text-xs bg-gray-100 px-2 py-1 rounded" dir="ltr">
          {{ row.original.slug }}
        </code>
      </template>

      <template #category-cell="{ row }">
        <UBadge color="info" variant="soft" size="sm">
          {{ categoryLabel(row.original.category) }}
        </UBadge>
      </template>

      <template #publishedAt-cell="{ row }">
        <span class="text-sm text-gray-500">
          {{ formatDate(row.original.publishedAt) }}
        </span>
      </template>

      <template #readingTime-cell="{ row }">
        <span class="text-sm text-gray-500">
          {{ row.original.readingTime }} دقیقه
        </span>
      </template>

      <template #actions-cell="{ row }">
        <div class="flex gap-2">
          <UButton
            icon="i-heroicons-pencil"
            size="sm"
            color="neutral"
            variant="soft"
            @click="navigateTo(`/admin/blogs/${row.original.id}/edit`)"
          />
          <UButton
            icon="i-heroicons-trash"
            size="sm"
            color="error"
            variant="soft"
            :loading="deletingId === row.original.id"
            @click="deleteBlog(row.original.id)"
          />
        </div>
      </template>
    </UTable>

    <UNotifications />
  </div>
</template>

<script setup lang="ts">
import type { Blog } from "~~/types/blog";
import { BLOG_CATEGORY_LABELS } from "~~/types/blog";

definePageMeta({ layout: "admin" });

interface TableColumn {
  accessorKey: string;
  header: string;
}

const columns: TableColumn[] = [
  { accessorKey: "thumbnail", header: "تصویر" },
  { accessorKey: "title", header: "عنوان" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "category", header: "دسته" },
  { accessorKey: "author", header: "نویسنده" },
  { accessorKey: "publishedAt", header: "تاریخ انتشار" },
  { accessorKey: "readingTime", header: "زمان مطالعه" },
  { accessorKey: "actions", header: "عملیات" },
];

const categoryFilterItems = [
  { label: "همه دسته‌بندی‌ها", value: "all" },
  { label: "سفر و گردشگری", value: "travel" },
  { label: "راهنمای سفر", value: "guide" },
  { label: "جاذبه‌های گردشگری", value: "attractions" },
  { label: "نکات سفر", value: "tips" },
];


const toast = useToast();
const blogs = ref<Blog[]>([]);
const loading = ref(false);
const deletingId = ref<number | null>(null);
const filterSearch = ref("");
const filterCategory = ref("all");
const isFilterOpen = ref(false);

const activeFilterCount = computed(
  () =>
    (filterSearch.value ? 1 : 0) +
    (filterCategory.value !== "all" ? 1 : 0));

const clearFilters = () => {
  filterSearch.value = "";
  filterCategory.value = "all";
};

const filteredBlogs = computed(() => {
  const search = filterSearch.value.trim().toLowerCase();

  return blogs.value.filter((b) => {
    if (search && ![b.title, b.slug, b.author].some((x) => x?.toLowerCase().includes(search))) {
      return false;
    }
    if (filterCategory.value !== "all" && b.category !== filterCategory.value) {
      return false;
    }
    return true;
  });
});

const categoryLabel = (category?: string) => {
  if (!category) return "—";
  return BLOG_CATEGORY_LABELS[category] || category;
};

const formatDate = (date: string) => {
  try {
    return new Date(date).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return date;
  }
};

const fetchBlogs = async () => {
  loading.value = true;
  try {
    const data = await $fetch<Blog[]>("/api/dashboard/blogs");
    blogs.value = data;
  } catch (error) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت لیست مقالات",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    console.error("خطا در دریافت مقالات:", error);
  } finally {
    loading.value = false;
  }
};

const deleteBlog = async (id: number) => {
  if (deletingId.value) return;

  const confirmed = confirm("آیا از حذف این مقاله اطمینان دارید؟");
  if (!confirmed) return;

  deletingId.value = id;
  try {
    await $fetch(`/api/dashboard/blogs/${id}`, {
      method: "DELETE",
    });

    toast.add({
      title: "موفقیت",
      description: "مقاله با موفقیت حذف شد",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    await fetchBlogs();
  } catch (error) {
    toast.add({
      title: "خطا",
      description: "خطا در حذف مقاله",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    console.error("خطا در حذف مقاله:", error);
  } finally {
    deletingId.value = null;
  }
};

onMounted(() => {
  fetchBlogs();
});
</script>
