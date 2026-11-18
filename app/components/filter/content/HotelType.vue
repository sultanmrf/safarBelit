<template>
  <div class="flex flex-col h-full bg-white gap-4">
    <div class="flex-1">
      <div class="flex flex-col gap-1">
        <button
          v-for="item in typeOptions"
          :key="item.id"
          type="button"
          @click="selectType(item.id)"
          class="flex items-center gap-3 rounded-xl px-2 py-0.5 transition-colors hover:bg-gray-3"
        >
          <span
            class="flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-200"
            :class="isSelected(item.id) ? 'border-primary' : 'border-gray-1'"
          >
            <span
              v-if="isSelected(item.id)"
              class="h-2.5 w-2.5 rounded-full bg-primary"
            />
          </span>

          <span
            class="text-sm font-medium"
            :class="isSelected(item.id) ? 'text-primary' : 'text-dark-main'"
          >
            {{ item.label }}
          </span>
        </button>
      </div>
    </div>

    <div class="flex items-center gap-3 pt-2" v-if="prop.filterType !== 'filters'">
      <UButton
        variant="outline"
        color="neutral"
        class="px-5 py-2.5 h-12 rounded-xl border-gray-1 text-gray-2 font-medium"
        @click="clearFilters"
      >
        حذف فیلتر
      </UButton>

      <UButton
        color="primary"
        class="flex-1 py-2.5 h-12 rounded-xl text-center justify-center font-medium"
        @click="applyFilter"
      >
        تایید و مشاهده {{ totalResults }} مورد
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
interface HotelTypeOption {
  id: string;
  label: string;
}

const selectedTypes = defineModel<string[]>({ default: [] });
const prop = defineProps<{
  filterType?: "filters" | "stars" | "sort" | "price" | "search" | "type";
}>();

const emit = defineEmits<{
  apply: [value: string[]];
}>();

const typeOptions: HotelTypeOption[] = [
  { id: "apartment", label: "هتل آپارتمان" },
  { id: "suite", label: "سوئیت" },
  { id: "private-home", label: "منزل شخصی" },
];

const totalResults = computed(() => selectedTypes.value.length);

const isSelected = (id: string) => selectedTypes.value.includes(id);

const selectType = (id: string) => {
  selectedTypes.value = isSelected(id) ? [] : [id];

  emit("apply", [...selectedTypes.value]);
};

const clearFilters = () => {
  selectedTypes.value = [];
};

const applyFilter = () => {
  emit("apply", selectedTypes.value);
};
</script>
