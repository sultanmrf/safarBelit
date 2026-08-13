<template>
  <div class="py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">مدیریت هتل‌ها</h1>
      <UButton
        icon="i-heroicons-plus"
        color="primary"
        @click="navigateTo('/admin/hotels/create')"
      >
        افزودن هتل جدید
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
            <div>
              <h2 class="font-semibold text-gray-500 text-lg">جستجوی هتل ها</h2>
            </div>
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
              :trailing-icon="isFilterOpen ? 'i-heroicons-chevron-up' : 'i-heroicons-chevron-down'"
              color="neutral"
              variant="outline"
              size="lg"
              @click="isFilterOpen = !isFilterOpen"
            >
              
            </UButton>
          </div>
        </div>
      </template>

      <UCollapsible v-model:open="isFilterOpen" :unmount-on-hide="false">
        <template #content>
          <div class="p-4 sm:p-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <UFormField label="نام هتل" name="filter-title">
              <UInput
                v-model="filterTitle"
                icon="i-heroicons-magnifying-glass"
                placeholder="جستجوی نام هتل..."
                class="w-full"
                size="lg"
              >         
              </UInput>
            </UFormField>

            <UFormField label="اسلاگ" name="filter-slug">
              <UInput
                v-model="filterSlug"
                icon="i-heroicons-link"
                placeholder="جستجوی اسلاگ..."
                class="w-full"
                size="lg"
              >
              </UInput>
            </UFormField>


            <UFormField label="شهر" name="filter-city">
              <USelect
                v-model="filterCity"
                :items="cityFilterItems"
                icon="i-heroicons-map-pin"
                placeholder="انتخاب شهر..."
                class="w-full"
                size="lg"
              />
            </UFormField>
          </div>

          <div
            class="flex items-center justify-between mt-5 pt-4 border-t border-gray-100 dark:border-gray-800"
          >
            <p class="text-sm text-gray-500">
              {{ filteredHotels.length.toLocaleString("fa-IR") }} هتل یافت شد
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

    <div v-else-if="!filteredHotels.length" class="py-24 text-center space-y-4">
      <UIcon name="i-heroicons-inbox" class="w-12 h-12 mx-auto text-gray-300" />
      <p class="text-gray-500">هتلی با این مشخصات یافت نشد</p>
      <UButton
        color="neutral"
        variant="outline"
        size="sm"
        @click="clearFilters"
      >
        پاکسازی فیلترها
      </UButton>
    </div>

    <UTable v-else :data="filteredHotels" :columns="columns" class="w-full bg-white rounded-xl border border-gray-100">
      <template #thumbnail-cell="{ row }">
        <img
          :src="row.original.thumbnail"
          :alt="row.original.title"
          class="w-16 h-16 object-cover rounded-xl"
        />
      </template>

      <template #price-cell="{ row }">
        <div class="space-y-1">
          <div class="font-semibold">
            {{ row.original.price.toLocaleString("fa-IR") }} تومان
          </div>
          <div v-if="row.original.discountPrice" class="text-sm text-green-600">
            {{ row.original.discountPrice.toLocaleString("fa-IR") }} تومان
          </div>
        </div>
      </template>

      <template #stars-cell="{ row }">
        <div class="flex gap-1">
          <UIcon
            v-for="star in row.original.stars"
            :key="star"
            name="i-heroicons-star-solid"
            class="w-4 h-4 text-yellow-400"
          />
        </div>
      </template>

      <template #isAvailable-cell="{ row }">
        <UBadge
          :color="row.original.isAvailable ? 'success' : 'error'"
          variant="soft"
        >
          {{ row.original.isAvailable ? "فعال" : "غیرفعال" }}
        </UBadge>
      </template>

      <template #actions-cell="{ row }">
        <div class="flex gap-2">
          <UButton
            icon="i-heroicons-pencil"
            size="sm"
            color="neutral"
            variant="soft"
            @click="navigateTo(`/admin/hotels/${row.original.id}/edit`)"
          />
          <UButton
            icon="i-heroicons-trash"
            size="sm"
            color="error"
            variant="soft"
            :loading="deletingId === row.original.id"
            @click="deleteHotel(row.original.id)"
          />
        </div>
      </template>
    </UTable>

    <UNotifications />
  </div>
</template>

<script setup lang="ts">
import type { Hotel } from "~~/types/hotel";
import { HOTEL_CITIES } from "~/utils/dashboard/hotelOptions";

definePageMeta({ layout: "admin" });

interface TableColumn {
  accessorKey: string;
  header: string;
}

const columns: TableColumn[] = [
  { accessorKey: "thumbnail", header: "تصویر" },
  { accessorKey: "title", header: "نام هتل" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "city", header: "شهر" },
  { accessorKey: "stars", header: "ستاره" },
  { accessorKey: "price", header: "قیمت" },
  { accessorKey: "isAvailable", header: "وضعیت" },
  { accessorKey: "actions", header: "عملیات" },
];

const cityFilterItems = [
  { label: "همه شهرها", value: "all" },
  ...HOTEL_CITIES,
];

const toast = useToast();
const hotels = ref<Hotel[]>([]);
const loading = ref(false);
const deletingId = ref<number | null>(null);
const filterSlug = ref("");
const filterTitle = ref("");
const filterCity = ref("all");
const isFilterOpen = ref(false);

const activeFilterCount = computed(
  () =>
    (filterSlug.value ? 1 : 0) +
    (filterTitle.value ? 1 : 0) +
    (filterCity.value !== "all" ? 1 : 0),
);

const clearFilters = () => {
  filterSlug.value = "";
  filterTitle.value = "";
  filterCity.value = "all";
};

const filteredHotels = computed(() => {
  const slug = filterSlug.value.trim().toLowerCase();
  const title = filterTitle.value.trim().toLowerCase();

  return hotels.value.filter((h) => {
    if (slug && !h.slug.toLowerCase().includes(slug)) return false;
    if (title && !h.title.toLowerCase().includes(title)) return false;
    if (filterCity.value !== "all" && h.city !== filterCity.value) return false;
    return true;
  });
});

const fetchHotels = async () => {
  loading.value = true;
  try {
    const data = await $fetch<Hotel[]>("/api/dashboard/hotels");
    hotels.value = data;
  } catch (error) {
    toast.add({
      title: "خطا",
      description: "خطا در دریافت لیست هتل‌ها",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    console.error("خطا در دریافت هتل‌ها:", error);
  } finally {
    loading.value = false;
  }
};

const deleteHotel = async (id: number) => {
  if (deletingId.value) return;

  const confirmed = confirm("آیا از حذف این هتل اطمینان دارید؟");
  if (!confirmed) return;

  deletingId.value = id;
  try {
    await $fetch(`/api/dashboard/hotels/${id}`, {
      method: "DELETE",
    });

    toast.add({
      title: "موفقیت",
      description: "هتل با موفقیت حذف شد",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    await fetchHotels();
  } catch (error) {
    toast.add({
      title: "خطا",
      description: "خطا در حذف هتل",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    console.error("خطا در حذف هتل:", error);
  } finally {
    deletingId.value = null;
  }
};

onMounted(() => {
  fetchHotels();
});
</script>
