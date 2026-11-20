<script setup lang="ts">
// مدل‌ها
const search = defineModel<string>("search", { default: "" });
const priceRange = defineModel<[number, number]>("priceRange", {
  default: [300000, 10000000],
});
const stars = defineModel<number[]>("stars", { default: [] });
const bedCount = defineModel<number[]>("bedCount", { default: [] });
const types = defineModel<string[]>("types", { default: [] });

const items = [
  {
    label: "جستجوی نام هتل",
    slot: "search",
  },
  {
    label: "بازه قیمتی",
    slot: "price",
  },
  {
    label: "ستاره هتل",
    slot: "stars",
  },
  {
    label: "تعداد تخت",
    slot: "beds",
  },
  {
    label: "نوع هتل",
    slot: "types",
  },
];

const openItems = ref(items.map((_, index) => String(index)));
</script>

<template>
  <div class="flex h-full min-h-0 flex-col overflow-hidden bg-white">
    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain custom-scrollbar">
      <UAccordion
        v-model="openItems"
        type="multiple"
        :items="items"
        :unmount-on-hide="false"
        class="w-full"
      >
        <template #trailing="{ open }">
          <IconsArrowDown :class="[
            open ? 'rotate-180' : 'rotate-0',
            'transition-transform duration-200 ms-auto',
          ]" size="md" icon-color="text-gray-400" />
        </template>

        <template #search>
          <div class="pb-6 px-1">
            <FilterContentSearch v-model="search" filter-type="filters" />
          </div>
        </template>

        <template #price>
          <div class="pb-6 px-1">
            <FilterContentPriceRange v-model="priceRange" filter-type="filters" />
          </div>
        </template>

        <template #stars>
          <div class="pb-6 px-1">
            <FilterContentStarRating v-model="stars" filter-type="filters" />
          </div>
        </template>

    
        <template #types>
          <div class="pb-6 px-1">
            <FilterContentHotelType v-model="types" filter-type="filters" />
          </div>
        </template>

        <template #beds>
          <div class="pb-6 px-1">
            <FilterContentBedCount v-model="bedCount" filter-type="filters" />
          </div>
        </template>

      </UAccordion>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #f1f1f1;
  border-radius: 10px;
}
</style>
