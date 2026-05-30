<script setup lang="ts">
import BtnPrimary from "../ui/BtnPrimary.vue";

const search = defineModel<string>("search", { default: "" });
const priceRange = defineModel<[number, number]>("priceRange", {
  default: [30000, 5000000],
});
const stars = defineModel<number[]>("stars", { default: [] });

const emit = defineEmits(["apply"]);

const items = [
  {
    label: "ستاره هتل",
    slot: "stars",
  },
  {
    label: "جستجوی نام هتل",
    slot: "search",
  },
  {
    label: "بازه قیمتی",
    slot: "price",
  },
];

const openItems = items.map((_, index) => String(index));
</script>

<template>
  <div class="flex h-full flex-col bg-white">
    <div class="min-h-0 flex-1 overflow-y-auto">
      <UAccordion
        type="multiple"
        :items="items"
        :unmount-on-hide="false"
        :default-value="openItems"
        :ui="{
          trigger: 'text-base',
          body: 'text-base text-muted',
        }"
        class="w-full"
      >
        <template #trailing="{ open }">
          <IconsArrowDown
            :class="[
              open ? 'rotate-180' : 'rotate-0',
              'transition-transform duration-200 ms-auto ',
            ]"
            size="md" icon-color="text-gray-2"
          />
        </template>

        <template #stars>
          <div class="pb-4">
            <FilterContentStarRating v-model="stars"/>
          </div>
        </template>

        <template #search>
          <div class="pb-4">
            <FilterContentSearch v-model="search" />
          </div>
        </template>

        <template #price>
          <div class="pb-4">
            <FilterContentPriceRange v-model="priceRange" />
          </div>
        </template>
      </UAccordion>
    </div>

    <div class="mt-auto border-t border-gray-100">
      <BtnPrimary
        class="h-13 w-full rounded-xl font-bold"
        @click="emit('apply')"
      >
        اعمال فیلتر
      </BtnPrimary>
    </div>
  </div>
</template>
