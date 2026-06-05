<template>
  <div class="flex flex-col h-full bg-white">
    <div class="flex-1">
      <div class="grid grid-cols-2 gap-3">
        <button
          v-for="item in starOptions"
          :key="item.value"
          @click="toggleStar(item.value)"
          class="relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 group"
          :class="[
            isSelected(item.value) 
              ? 'border-blue-500 bg-blue-50/50 shadow-sm' 
              : 'border-gray-100 hover:border-gray-200 bg-white'
          ]"
        >
          <div 
            v-if="isSelected(item.value)"
            class="absolute top-2 left-2 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center"
          >
            <UIcon name="i-heroicons-check" class="text-white text-[10px]" />
          </div>

          <span 
            class="text-sm font-bold mb-1"
            :class="isSelected(item.value) ? 'text-blue-700' : 'text-gray-800'"
          >
            {{ item.label }}
          </span>

          <span class="text-xs text-gray-500">
            {{ item.count }} هتل
          </span>
        </button>
      </div>
    </div>

    <div class="flex items-center gap-3" v-if="prop.filterType !== 'filters'">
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
  </div>
</template>

<script setup lang="ts">

interface StarOption {
  label: string;
  count: number;
  value: number;
}

const selectedStars = defineModel<number[]>({ default: [] });
const prop = defineProps<{ filterType?: "filters" | "stars" | "sort" | "price" | "search"}>();

const emit = defineEmits<{
  apply: [value: number[]]
}>()

const starOptions: StarOption[] = [
  { label: '۵ ستاره', count: 9, value: 5 },
  { label: '۴ ستاره', count: 12, value: 4 },
  { label: '۳ ستاره و کمتر', count: 85, value: 3 },
];


const totalResults = computed(() => {
  if (selectedStars.value.length === 0) return 0;
  return starOptions
    .filter(opt => selectedStars.value.includes(opt.value))
    .reduce((sum, opt) => sum + opt.count, 0);
});

const isSelected = (value: number) => selectedStars.value.includes(value);

const toggleStar = (value: number) => {
  const index = selectedStars.value.indexOf(value);
  if (index === -1) {
    selectedStars.value.push(value); 
  } else {
    selectedStars.value.splice(index, 1); 
  }

    console.log('selectedStars:', selectedStars.value)
  emit('apply', [...selectedStars.value])

};

const clearFilters = () => {
  selectedStars.value = [];
};

const applyRating = () => {
  emit("apply", selectedStars.value)
};
</script>

<style scoped>
.dir-rtl {
  direction: rtl;
}
</style>
