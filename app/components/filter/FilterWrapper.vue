<script setup lang="ts">
import { ref, computed, provide } from "vue";
const overlay = useOverlayManager();

const isModalOpen = ref(false);
const activeFilterType = ref<
  "stars" | "sort" | "price" | "filters" | "search" | null
>(null);

const { filters, applyFilters } = useFilters();

const priceRange = computed<[number, number]>({
  get: () => [filters.price_min ?? 0, filters.price_max ?? 5000000],
  set: ([min, max]) => {
    filters.price_min = min;
    filters.price_max = max;
  },
});

const openModal = (type: "filters" | "stars" | "sort" | "price" | "search") => {
  activeFilterType.value = type;
  overlay.open("FilterPanel");
  isModalOpen.value = true;
};

const isVisible = computed({
  get: () => overlay.isOpen("FilterPanel"),
  set: (val) => (val ? overlay.open("FilterPanel") : overlay.close()),
});

const onApply = async () => {
  await applyFilters(); 
  isVisible.value = false;
};
</script>

<template>
  <div class="flex gap-2 overflow-x-auto my-4 scrollbar-hide">
    <FilterButton label="فیلترها" icon="filter" @click="openModal('filters')" />
    <FilterButton label="مرتب سازی" icon="sort" @click="openModal('sort')" />
    <FilterButton label="بازه قیمتی" :has-dropdown="true" @click="openModal('price')" />
    <FilterButton label="تعداد ستاره" :has-dropdown="true" @click="openModal('stars')" />
    <FilterButton label="جستجوی نام هتل" :has-dropdown="true" @click="openModal('search')" />
  </div>

  <USlideover
    v-model:open="isVisible"
    :ui="{ content: '!max-w-none w-full' }"
    :side="activeFilterType == 'filters' ? 'right' : 'bottom'"
  >
    <template #content>
      <UCard class="flex flex-col flex-1 overflow-y-auto">
        <template #header>
          <div class="flex items-center justify-between">
            <span class="font-bold text-md" v-if="activeFilterType == 'filters'">فیلتر ها</span>
            <span class="font-bold text-md" v-if="activeFilterType == 'sort'">مرتب سازی</span>
            <span class="font-bold text-md" v-if="activeFilterType == 'price'">بازه قیمتی</span>
            <span class="font-bold text-md" v-if="activeFilterType == 'stars'">تعداد ستاره</span>
            <span class="font-bold text-md" v-if="activeFilterType == 'search'">جستجوی نام هتل</span>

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
        />

        <FilterContentSortOptions
          v-if="activeFilterType == 'sort'"
          :filter-type="activeFilterType"
          v-model="filters.sort"
          @close="isVisible = false"
        />

        <FilterContentStarRating
          v-if="activeFilterType == 'stars'"
          :filter-type="activeFilterType"
          v-model="filters.starRating"
        />

        <FilterContentSearch
          v-if="activeFilterType == 'search'"
          :filter-type="activeFilterType"
          v-model="filters.search"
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
