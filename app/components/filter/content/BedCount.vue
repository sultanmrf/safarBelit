<template>
  <div class="flex flex-col h-full bg-white">
    <ul v-if="isMobileSheet" class="divide-y divide-gray-100">
      <li
        v-for="option in bedOptions"
        :key="option.value"
        @click="selectBed(option.value)"
        class="flex cursor-pointer items-center justify-between p-3 transition-colors active:bg-gray-50"
      >
        <span
          class="text-sm font-medium transition-colors"
          :class="isSelected(option.value) ? 'text-blue-600' : 'text-gray-700'"
        >
          {{ option.label }}
        </span>

        <div
          class="flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all"
          :class="
            isSelected(option.value) ? 'border-blue-500' : 'border-gray-300'
          "
        >
          <div
            v-if="isSelected(option.value)"
            class="h-3.5 w-3.5 rounded-full bg-blue-500"
          />
        </div>
      </li>
    </ul>

    <template v-else>
      <div class="flex-1">
        <div class="flex flex-col gap-1">
          <button
            v-for="option in bedOptions"
            :key="option.value"
            type="button"
            @click="selectBed(option.value)"
            class="flex items-center gap-3 rounded-xl px-2 py-0.5 transition-colors hover:bg-gray-3"
          >
            <span
              class="flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-200"
              :class="
                isSelected(option.value) ? 'border-primary' : 'border-gray-1'
              "
            >
              <span
                v-if="isSelected(option.value)"
                class="h-2.5 w-2.5 rounded-full bg-primary"
              />
            </span>

            <span
              class="text-sm font-medium"
              :class="
                isSelected(option.value) ? 'text-primary' : 'text-dark-main'
              "
            >
              {{ option.label }}
            </span>
          </button>
        </div>
      </div>

      <div class="flex items-center gap-3" v-if="showSheetActions">
        <UButton
          variant="outline"
          color="error"
          class="px-6 py-2.5 mt-4 h-13 rounded-xl border-red-200 text-nowrap text-red-500 font-medium"
          @click="clearFilters"
        >
          حذف فیلتر
        </UButton>

        <UButton
          variant="solid"
          color="primary"
          class="px-6 py-2.5 mt-4 h-13 rounded-xl text-center text-nowrap justify-center w-full font-medium"
          @click="applyFilter"
        >
          مشاهده {{ totalResults }} نتیجه
        </UButton>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
interface BedOption {
  value: number;
  label: string;
}

const selectedBeds = defineModel<number[]>({ default: [] });
const prop = defineProps<{
  filterType?: "filters" | "stars" | "sort" | "price" | "search" | "beds";
}>();

const emit = defineEmits<{
  apply: [value: number[]];
}>();

const bedOptions: BedOption[] = [
  { value: 1, label: "۱ تخته" },
  { value: 2, label: "۲ تخته" },
  { value: 3, label: "۳ تخته" },
  { value: 4, label: "۴ تخته" },
  { value: 5, label: "۵ تخته و بیشتر" },
];

const isMobileSheet = computed(() => prop.filterType === "beds");
const showSheetActions = computed(
  () => prop.filterType !== "filters" && !isMobileSheet.value,
);

const totalResults = computed(() => selectedBeds.value.length);

const isSelected = (value: number) => selectedBeds.value.includes(value);

const selectBed = (value: number) => {
  selectedBeds.value = isSelected(value) ? [] : [value];
  emit("apply", [...selectedBeds.value]);
};

const clearFilters = () => {
  selectedBeds.value = [];
};

const applyFilter = () => {
  emit("apply", selectedBeds.value);
};
</script>