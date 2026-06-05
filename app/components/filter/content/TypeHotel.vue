<template>
  <div class="flex flex-col h-full bg-white gap-4">
    <div class="flex-1 overflow-y-auto custom-scrollbar">
      <div class="space-y-2">
        <div
          v-for="item in typeOptions"
          :key="item.id"
          @click="toggleType(item.id)"
          class="flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 group"
          :class="[
            isSelected(item.id) 
              ? 'border-blue-500 bg-blue-50/30' 
              : 'border-gray-100 hover:border-gray-200 bg-gray-50/30'
          ]"
        >
          <div class="flex items-center gap-3">
            <!-- آیکون بصری برای هر نوع -->
            <div 
              class="w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
              :class="isSelected(item.id) ? 'bg-blue-500 text-white' : 'bg-white text-gray-400 border border-gray-100'"
            >
                          <UIcon :name="item.icon" class="text-xl" />

            </div>
            
            <div class="flex flex-col">
              <span 
                class="text-sm font-bold"
                :class="isSelected(item.id) ? 'text-blue-900' : 'text-gray-700'"
              >
                {{ item.label }}
              </span>
              <span class="text-[11px] text-gray-400 mt-0.5">
                {{ item.description }}
              </span>
            </div>
          </div>

          <!-- چک‌باکس سفارشی -->
          <div 
            class="w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all"
            :class="[
              isSelected(item.id)
                ? 'bg-blue-500 border-blue-500'
                : 'border-gray-300 bg-white'
            ]"
          >
          </div>
        </div>
      </div>
    </div>

    <div class="flex items-center gap-3 pt-2" v-if="prop.filterType !== 'filters'">
      <UButton
        variant="outline"
        color="neutral"
        class="px-5 py-2.5 h-12 rounded-xl border-gray-200 text-gray-500 font-medium"
        @click="clearFilters"
      >
        حذف فیلتر
      </UButton>

      <UButton
        color="primary"
        class="flex-1 py-2.5 h-12 rounded-xl text-center justify-center font-medium shadow-lg shadow-blue-100"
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
  description: string;
  icon: string;
  count: number;
}

const selectedTypes = defineModel<string[]>({ default: [] });
const prop = defineProps<{ filterType?: "filters" | "stars" | "sort" | "price" | "search" | "type" }>();

const emit = defineEmits<{
  apply: [value: string[]]
}>()

const typeOptions: HotelTypeOption[] = [
  { id: 'apartment', label: 'هتل آپارتمان', description: 'مناسب برای اقامت‌های خانوادگی', icon: 'i-heroicons-building-office-2', count: 24 },
  { id: 'suite', label: 'سوئیت آپارتمان', description: 'واحد‌های مستقل با امکانات کامل', icon: 'i-heroicons-home-modern', count: 18 },
  { id: 'villa', label: 'ویلا باغ', description: 'فضای سبز اختصاصی و لوکس', icon: 'i-heroicons-sun', count: 7 },
];

const totalResults = computed(() => {
  if (selectedTypes.value.length === 0) return 0;
  return typeOptions
    .filter(opt => selectedTypes.value.includes(opt.id)) // اصلاح شده: id
    .reduce((sum, opt) => sum + opt.count, 0);
});

const isSelected = (id: string) => selectedTypes.value.includes(id);

const toggleType = (id: string) => {
    debugger;
  const index = selectedTypes.value.indexOf(id);
  if (index === -1) {
    selectedTypes.value.push(id);
  } else {
    selectedTypes.value.splice(index, 1);
  }
  emit('apply', [...selectedTypes.value]);
};

const clearFilters = () => {
  selectedTypes.value = [];
};

const applyFilter = () => {
  emit("apply", selectedTypes.value);
};
</script>
