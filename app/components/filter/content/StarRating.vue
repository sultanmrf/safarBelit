<template>
  <div class="flex flex-col h-full bg-white">
    <ul v-if="isMobileSheet" class="divide-y divide-gray-100">
      <li
        v-for="star in starOptions"
        :key="star"
        @click="selectStar(star)"
        class="flex cursor-pointer items-center justify-between p-3 transition-colors active:bg-gray-50"
      >
        <span
          class="flex items-center gap-1 text-sm font-medium transition-colors"
          :class="isSelected(star) ? 'text-blue-600' : 'text-gray-700'"
        >
          {{ star.toLocaleString("fa-IR") }} ستاره
          <IconsStar size="sm" icon-color="text-mokamel" />
        </span>

        <div
          class="flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all"
          :class="isSelected(star) ? 'border-blue-500' : 'border-gray-300'"
        >
          <div
            v-if="isSelected(star)"
            class="h-3.5 w-3.5 rounded-full bg-blue-500"
          />
        </div>
      </li>
    </ul>

    <template v-else>
      <div class="flex-1">
        <div class="grid grid-cols-2 gap-1">
          <button
            v-for="star in starOptions"
            :key="star"
            type="button"
            @click="selectStar(star)"
            class="flex items-center gap-3 rounded-xl px-2 py-0.5 transition-colors hover:bg-gray-3"
          >
            <span
              class="flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-200"
              :class="isSelected(star) ? 'border-primary' : 'border-gray-1'"
            >
              <span
                v-if="isSelected(star)"
                class="h-2.5 w-2.5 rounded-full bg-primary"
              />
            </span>

            <span class="flex items-center gap-1">
              <span
                class="text-sm font-medium"
                :class="isSelected(star) ? 'text-primary' : 'text-dark-main'"
              >
                {{ star.toLocaleString("fa-IR") }} ستاره
              </span>
              <IconsStar size="sm" icon-color="text-mokamel" />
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
          @click="applyRating"
        >
          مشاهده {{ totalResults }} نتیجه
        </UButton>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
const selectedStars = defineModel<number[]>({ default: [] });
const prop = defineProps<{
  filterType?: "filters" | "stars" | "sort" | "price" | "search";
}>();

const emit = defineEmits<{
  apply: [value: number[]];
}>();

const starOptions = [1, 2, 3, 4, 5];

const isMobileSheet = computed(() => prop.filterType === "stars");
const showSheetActions = computed(
  () => prop.filterType !== "filters" && !isMobileSheet.value,
);

const totalResults = computed(() => selectedStars.value.length);

const isSelected = (value: number) => selectedStars.value.includes(value);

const selectStar = (value: number) => {
  selectedStars.value = isSelected(value) ? [] : [value];
  emit("apply", [...selectedStars.value]);
};

const clearFilters = () => {
  selectedStars.value = [];
};

const applyRating = () => {
  emit("apply", selectedStars.value);
};
</script>

<style scoped>
.dir-rtl {
  direction: rtl;
}
</style>