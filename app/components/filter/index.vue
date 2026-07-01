<script setup lang="ts">
import BtnPrimary from "../ui/BtnPrimary.vue";

// مدل‌ها
const search = defineModel<string>("search", { default: "" });
const priceRange = defineModel<[number, number]>("priceRange", {
  default: [300000, 10000000],
});
const stars = defineModel<number[]>("stars", { default: [] });
const types = defineModel<string[]>("types", { default: [] });

const emit = defineEmits(["apply"]);

const items = [
  {
    label: "جستجوی نام هتل",
    slot: "search",
  },
  {
    label: "ستاره هتل",
    slot: "stars",
  },
  // {
  //   label: "نوع اقامتگاه",
  //   slot: "types",
  // },
  {
    label: "بازه قیمتی",
    slot: "price",
  },
];

const openItems = items.map((item) => item.slot);
</script>

<template>
  <div class="flex h-full flex-col bg-white">
    <div class="min-h-0 flex-1 overflow-y-auto custom-scrollbar">
      <UAccordion
        type="multiple"
        :items="items"
        :unmount-on-hide="false"
        :default-value="openItems"
        class="w-full"
      >
        <template #trailing="{ open }">
          <IconsArrowDown
            :class="[
              open ? 'rotate-180' : 'rotate-0',
              'transition-transform duration-200 ms-auto',
            ]"
            size="md"
            icon-color="text-gray-400"
          />
        </template>

        <template #search>
          <div class="pb-6 px-1">
            <FilterContentSearch v-model="search" filter-type="filters" />
          </div>
        </template>

        <template #stars>
          <div class="pb-6 px-1">
            <FilterContentStarRating v-model="stars" filter-type="filters" />
          </div>
        </template>

        <!-- <template #types>
          <div class="pb-6 px-1">
            <FilterContentTypeHotel v-model="types" filter-type="filters" />
          </div>
        </template> -->

        <template #price>
          <div class="pb-6 px-1">
            <FilterContentPriceRange
              v-model="priceRange"
              filter-type="filters"
            />
          </div>
        </template>
      </UAccordion>
    </div>

    <div class="mt-auto border-t border-gray-100 p-4">
      <BtnPrimary
        class="h-13 w-full rounded-2xl font-bold text-lg shadow-lg shadow-blue-100"
        @click="emit('apply')"
      >
        اعمال فیلترها
      </BtnPrimary>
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
