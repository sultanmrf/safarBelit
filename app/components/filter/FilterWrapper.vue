<script setup lang="ts">
import { ref, computed, provide } from "vue";
import type { HotelFilters } from "~~/types/filter";

const overlay = useOverlayManager();

const isModalOpen = ref(false);
const activeFilterType = ref<
  "stars" | "sort" | "price" | "filters" | "search" | null
>(null);

const { filters, applyFilters, priceRange } = useFilters();
const { fetchHotels } = useHotels();

const openModal = (type: "filters" | "stars" | "sort" | "price" | "search") => {
  activeFilterType.value = type;
  overlay.open("FilterPanel");
  isModalOpen.value = true;
};

const isVisible = computed({
  get: () => overlay.isOpen("FilterPanel"),
  set: (val) => (val ? overlay.open("FilterPanel") : overlay.close()),
});

// Map UI filters -> API filters
const toHotelFilters = (): HotelFilters => ({
  search: filters.search || undefined,
  starRating: filters.starRating?.length ? filters.starRating : undefined,
  price_min: filters.price_min ?? undefined,
  price_max: filters.price_max ?? undefined,
  types: filters.types ?? undefined,
  sort: filters.sort && filters.sort !== "default" ? filters.sort : undefined,
});

const onApply = async () => {
  await applyFilters();
  await fetchHotels(toHotelFilters());
  isVisible.value = false;
};
</script>

<template>
  <section
    class="section-filters-lg grid-cols-12 gap-2 overflow-x-auto my-2 scrollbar-hide hidden lg:grid"
  >
    <!-- <FilterContentSortOtionsLg
      v-model="filters.sort"
      @close="isVisible = false"
      @apply="onApply"
      class="col-span-7"
    /> -->
  </section>

  <section
    class="section-filters-sm flex flex-nowrap flex-1 gap-2 overflow-x-auto my-4 scrollbar-hide lg:hidden"
  >
    <FilterButton
      label="فیلترها"
      icon="filter"
      @click="openModal('filters')"
      class="shrink-0"
    />
    <FilterButton
      label="مرتب سازی"
      icon="sort"
      @click="openModal('sort')"
      class="shrink-0"
    />

    <FilterButton
      label="بازه قیمتی"
      :has-dropdown="true"
      @click="openModal('price')"
    />
    <FilterButton
      label="تعداد ستاره"
      :has-dropdown="true"
      @click="openModal('stars')"
    />
    <FilterButton
      label="جستجوی نام هتل"
      :has-dropdown="true"
      @click="openModal('search')"
    />
  </section>

  <USlideover
    v-model:open="isVisible"
    :ui="{ content: '!max-w-none w-full' }"
    :side="activeFilterType == 'filters' ? 'right' : 'bottom'"
  >
    <template #content>
      <UCard class="flex flex-col flex-1 overflow-y-auto">
        <template #header>
          <div class="flex items-center justify-between">
            <span class="font-bold text-md" v-if="activeFilterType == 'filters'"
              >فیلتر ها</span
            >
            <span class="font-bold text-md" v-if="activeFilterType == 'sort'"
              >مرتب سازی</span
            >
            <span class="font-bold text-md" v-if="activeFilterType == 'price'"
              >بازه قیمتی</span
            >
            <span class="font-bold text-md" v-if="activeFilterType == 'stars'"
              >تعداد ستاره</span
            >
            <span class="font-bold text-md" v-if="activeFilterType == 'search'"
              >جستجوی نام هتل</span
            >

            <UButton
              variant="ghost"
              color="neutral"
              @click="isVisible = false"
              class="!ps-0"
            >
              <IconsXmark size="sm" icon-color="text-gray-2" />
            </UButton>
          </div>
        </template>

        <FilterContentPriceRange
          v-if="activeFilterType == 'price'"
          :filter-type="activeFilterType"
          v-model="priceRange"
          @apply="onApply"
        />

        <FilterContentSortOptions
          v-if="activeFilterType == 'sort'"
          :filter-type="activeFilterType"
          v-model="filters.sort"
          @close="isVisible = false"
          @apply="onApply"
        />

        <FilterContentSortOptions
          v-if="activeFilterType == 'stars'"
          :filter-type="activeFilterType"
          v-model="filters.starRating"
          @apply="onApply"
        />

        <FilterContentSearch
          v-if="activeFilterType == 'search'"
          :filter-type="activeFilterType"
          v-model="filters.search"
          @apply="onApply"
        />

        <Filter
          v-if="activeFilterType == 'filters'"
          v-model:search="filters.search"
          v-model:stars="filters.starRating"
          v-model:priceRange="priceRange"
          @apply="onApply"
        />
      </UCard>
    </template>
  </USlideover>
</template>
