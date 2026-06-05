<template>
  <div class="flex items-center justify-between gap-3 rounded-2xl bg-white py-3 pe-3 ps-0 ms-auto">
    <div
      class="flex w-full flex-row-reverse items-center justify-start gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-2"
    >
      <button
        v-for="option in sortOptions"
        :key="option.value"
        type="button"
        @click="selectOption(option.value)"
        class="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition"
        :class="
          modelValue === option.value
            ? 'bg-primary text-white shadow-sm'
            : 'bg-transparent text-gray-700 hover:bg-white hover:shadow-sm'
        "
      >
        <UIcon
          :name="option.icon"
          class="h-4 w-4"
          :class="modelValue === option.value ? 'text-white' : 'text-gray-500'"
        />
        <span>{{ option.label }}</span>

        <span
          v-if="modelValue === option.value"
          class="ms-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/20"
          aria-hidden="true"
        >
          <span class="h-2 w-2 rounded-full bg-white" />
        </span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HotelSortType } from "~~/types/filter";

interface SortOption {
  label: string;
  value: HotelSortType;
  icon: string;
}

const modelValue = defineModel<HotelSortType>({ default: "default" });

const emit = defineEmits<{
  apply: [value: HotelSortType];
}>();

const sortOptions: SortOption[] = [
    { label: "کمترین قیمت", value: "price_asc", icon: "i-heroicons-arrow-down-circle" },
    { label: "بیشترین قیمت", value: "price_desc", icon: "i-heroicons-arrow-up-circle" },
    { label: "پیش‌فرض", value: "default", icon: "i-heroicons-sparkles" },
];

const selectOption = (value: HotelSortType) => {
  modelValue.value = value;
  emit("apply", value);
};
</script>
