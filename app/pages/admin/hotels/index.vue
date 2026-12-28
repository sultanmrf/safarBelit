<template>
  <div class="py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">مدیریت هتلها</h1>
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
            <h2 class="font-semibold text-gray-500 text-lg">جستجوی هتلها</h2>
          </div>

          <div class="flex items-center gap-3">
            <UBadge v-if="activeFilterCount" color="primary" variant="soft" size="sm">
              {{ activeFilterCount }} فیلتر فعال
            </UBadge>

            <UButton
              :trailing-icon="
                isFilterOpen
                  ? 'i-heroicons-chevron-up'
                  : 'i-heroicons-chevron-down'
              "
              color="neutral"
              variant="outline"
              size="lg"
              @click="isFilterOpen = !isFilterOpen"
            />
          </div>
        </div>
      </template>

      <UCollapsible v-model:open="isFilterOpen" :unmount-on-hide="false">
        <template #content>
          <div class="p-4 sm:p-6">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <UFormField label="نام هتل" name="filter-name">
                <UInput
                  v-model="filterName"
                  icon="i-heroicons-magnifying-glass"
                  placeholder="جستجوی نام هتل..."
                  class="w-full"
                  size="lg"
                />
              </UFormField>

              <UFormField label="اسلاگ" name="filter-slug">
                <UInput
                  v-model="filterSlug"
                  icon="i-heroicons-link"
                  placeholder="جستجوی اسلاگ..."
                  class="w-full"
                  size="lg"
                />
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

              <UFormField label="وضعیت" name="filter-status">
                <USelect
                  v-model="filterStatus"
                  :items="statusFilterItems"
                  placeholder="انتخاب وضعیت..."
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
      <DashboardLoadingDot/>
    </div>

    <div v-else-if="!filteredHotels.length" class="py-24 text-center space-y-4">
      <UIcon name="i-heroicons-inbox" class="w-12 h-12 mx-auto text-gray-300" />
      <p class="text-gray-500">هتلی با این مشخصات یافت نشد</p>
      <UButton color="neutral" variant="outline" size="sm" @click="clearFilters">
        پاکسازی فیلترها
      </UButton>
    </div>

    <UTable
      v-else
      :data="filteredHotels"
      :columns="columns"
      class="w-full bg-white rounded-xl border border-gray-100"
    >
      <template #featured_image-cell="{ row }">
        <img
          v-if="row.original.featured_image?.url"
          :src="row.original.featured_image.url"
          :alt="row.original.name"
          class="w-16 h-16 object-cover rounded-xl"
        />
        <UIcon
          v-else
          name="i-heroicons-photo"
          class="w-8 h-8 text-gray-300"
        />
      </template>

      <template #name-cell="{ row }">
        <span class="font-semibold">{{ row.original.name }}</span>
      </template>

      <template #city-cell="{ row }">
        {{ row.original.city?.name ?? "-" }}
      </template>

      <template #hotel_type-cell="{ row }">
        <span class="text-sm text-gray-700">
          {{ row.original.hotel_type?.name ?? "—" }}
        </span>
      </template>

      <template #star_rating-cell="{ row }">
        <div class="flex gap-1">
          <UIcon
            v-for="star in row.original.star_rating ?? 0"
            :key="star"
            name="i-heroicons-star-solid"
            class="w-4 h-4 text-yellow-400"
          />
        </div>
      </template>

      <template #is_active-cell="{ row }">
        <UBadge :color="row.original.is_active ? 'success' : 'error'" variant="soft">
          {{ row.original.is_active ? "فعال" : "غیرفعال" }}
        </UBadge>
      </template>

      <template #is_published-cell="{ row }">
        <UBadge
          :color="row.original.is_published ? 'success' : 'neutral'"
          variant="soft"
        >
          {{ row.original.is_published ? "منتشر شده" : "پیشنویس" }}
        </UBadge>
      </template>

      <template #actions-cell="{ row }">
        <div class="flex flex-wrap gap-2">
          <UButton
            icon="i-heroicons-pencil"
            size="sm"
            color="neutral"
            variant="soft"
            aria-label="ویرایش"
            @click="navigateTo(`/admin/hotels/${row.original.id}/edit`)"
          />
          <UButton
            icon="i-heroicons-magnifying-glass"
            size="sm"
            color="info"
            variant="soft"
            aria-label="تنظیم SEO"
            @click="navigateTo(`/admin/hotels/${row.original.id}/seo`)"
          >تنظیم سئو</UButton>
        </div>
      </template>
    </UTable>

    <UNotifications />
  </div>
</template>

<script setup lang="ts">
import type { AdminHotel } from "~~/types/hotel/admin";
import { useHotel } from "~/composables/dashboard/useHotel";
import { useCities } from "~/composables/dashboard/useCities";

definePageMeta({ layout: "admin" });

interface TableColumn {
  accessorKey: string;
  header: string;
}

const columns: TableColumn[] = [
  { accessorKey: "featured_image", header: "تصویر" },
  { accessorKey: "name", header: "نام هتل" },
  { accessorKey: "slug", header: "اسلاگ" },
  { accessorKey: "city", header: "شهر" },
  { accessorKey: "hotel_type", header: "نوع هتل" },
  { accessorKey: "star_rating", header: "ستاره" },
  { accessorKey: "is_active", header: "وضعیت" },
  { accessorKey: "is_published", header: "انتشار" },
  { accessorKey: "actions", header: "عملیات" },
];

const statusFilterItems = [
  { label: "همه وضعیتها", value: "all" },
  { label: "فعال", value: "active" },
  { label: "غیرفعال", value: "inactive" },
];

const toast = useToast();
const { hotels, loading, fetchHotels, listError } = useHotel();
const { cities } = useCities();

const filterName = ref("");
const filterSlug = ref("");
const filterCity = ref<number | "all">("all");
const filterStatus = ref("all");
const isFilterOpen = ref(false);

const cityFilterItems = computed(() => [
  { label: "همه شهرها", value: "all" },
  ...cities.value.map((city) => ({ label: city.name, value: city.id })),
]);

const activeFilterCount = computed(
  () =>
    (filterName.value ? 1 : 0) +
    (filterSlug.value ? 1 : 0) +
    (filterCity.value !== "all" ? 1 : 0) +
    (filterStatus.value !== "all" ? 1 : 0),
);

const clearFilters = () => {
  filterName.value = "";
  filterSlug.value = "";
  filterCity.value = "all";
  filterStatus.value = "all";
};

const filteredHotels = computed<AdminHotel[]>(() => {
  const name = filterName.value.trim().toLowerCase();
  const slug = filterSlug.value.trim().toLowerCase();

  return hotels.value.filter((hotel) => {
    if (name && !hotel.name.toLowerCase().includes(name)) return false;
    if (slug && !hotel.slug.toLowerCase().includes(slug)) return false;
    if (
      filterCity.value !== "all" &&
      (hotel.city?.id ?? hotel.city_id) !== filterCity.value
    ) {
      return false;
    }
    if (filterStatus.value === "active" && !hotel.is_active) return false;
    if (filterStatus.value === "inactive" && hotel.is_active) return false;
    return true;
  });
});

onMounted(async () => {
  await fetchHotels();
  if (listError.value) {
    toast.add({
      title: "خطا",
      description: listError.value,
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  }
});
</script>
