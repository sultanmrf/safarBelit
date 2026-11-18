<script setup lang="ts">
import { ref, computed, provide } from "vue";
import type { HotelFilters } from "~~/types/filter";

const overlay = useOverlayManager();

const isModalOpen = ref(false);
const activeFilterType = ref<
  "stars" | "beds" | "sort" | "price" | "filters" | "search" | null
>(null);

const { filters, priceRange } = useFilters();
const { filterHotels } = useHotels();


const openModal = (
  type: "filters" | "stars" | "beds" | "sort" | "price" | "search",
) => {
  activeFilterType.value = type;
  overlay.open("FilterPanel");
  isModalOpen.value = true;
};

const isVisible = computed({
  get: () => overlay.isOpen("FilterPanel"),
  set: (val) => (val ? overlay.open("FilterPanel") : overlay.close()),
});

const toHotelFilters = (): HotelFilters => ({
  search: filters.search || undefined,
  starRating: filters.starRating?.length ? filters.starRating : undefined,
  price_min: filters.price_min ?? undefined,
  price_max: filters.price_max ?? undefined,
  types: filters.types?.length ? filters.types : undefined,
  bedCount: filters.bedCount?.length ? filters.bedCount : undefined,
  sort: filters.sort && filters.sort !== "default" ? filters.sort : undefined,
});

const onApply = async () => {
  await filterHotels(toHotelFilters());
  isVisible.value = false;
};

const isFiltersPanel = computed(() => activeFilterType.value === "filters");

const slideoverUi = computed(() => ({
  content: isFiltersPanel.value
    ? "!max-w-none h-dvh max-h-dvh w-full"
    : "w-full max-h-[50dvh] h-auto rounded-t-2xl border-t border-gray-100 shadow-lg",
}));

const cardUi = computed(() => ({
  root: isFiltersPanel.value
    ? "h-full max-h-dvh flex flex-col overflow-hidden"
    : "flex max-h-[50dvh] w-full flex-col overflow-hidden rounded-t-2xl",
  header: "shrink-0",
  body: isFiltersPanel.value
    ? "flex min-h-0 flex-1 flex-col overflow-hidden p-4 sm:p-6 pb-0"
    : "max-h-[calc(50dvh-4rem)] overflow-y-auto overscroll-contain p-4 sm:p-6",
  footer:
    "shrink-0 border-t border-gray-100 bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]",
}));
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
      icon="star"
      @click="openModal('stars')"
      class="shrink-0"
    />
    <FilterButton
      label="تعداد تخت"
      icon="bed"
      @click="openModal('beds')"
      class="shrink-0"
    />
    <FilterButton
      label="جستجوی نام هتل"
      :has-dropdown="true"
      @click="openModal('search')"
    />
  </section>

  <USlideover
    v-model:open="isVisible"
    :ui="slideoverUi"
    :side="isFiltersPanel ? 'right' : 'bottom'"
  >
    <template #content>
      <UCard
        :class="
          isFiltersPanel
            ? 'flex h-full max-h-dvh flex-col overflow-hidden'
            : 'flex w-full max-h-[50dvh] flex-col overflow-hidden'
        "
        :ui="cardUi"
      >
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
            <span class="font-bold text-md" v-if="activeFilterType == 'beds'"
              >تعداد تخت</span
            >
            <span class="font-bold text-md" v-if="activeFilterType == 'search'"
              >جستجوی نام هتل</span
            >

            <UButton
              variant="ghost"
              color="neutral"
              @click="isVisible = false"
              class="!px-0"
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

        <FilterContentStarRating
          v-if="activeFilterType == 'stars'"
          :filter-type="activeFilterType"
          v-model="filters.starRating"
          @apply="onApply"
        />

        <FilterContentBedCount
          v-if="activeFilterType == 'beds'"
          :filter-type="activeFilterType"
          v-model="filters.bedCount"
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
          class="min-h-0 flex-1"
          v-model:search="filters.search"
          v-model:stars="filters.starRating"
          v-model:bed-count="filters.bedCount"
          v-model:types="filters.types"
          v-model:priceRange="priceRange"
        />

        <template v-if="activeFilterType == 'filters'" #footer>
          <UButton
            color="primary"
            variant="solid"
            class="h-13 w-full justify-center rounded-2xl text-lg font-bold shadow-lg shadow-blue-100"
            @click="onApply"
          >
            اعمال فیلترها
          </UButton>
        </template>
      </UCard>
    </template>
  </USlideover>
</template>
