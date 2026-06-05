<template>
  <div class="flex flex-col h-full bg-white">
    <div class="flex-1">
      <ul class="divide-y divide-gray-100">
        <li
          v-for="option in sortOptions"
          :key="option.value"
          @click="selectOption(option.value)"
          class="flex items-center justify-between p-3 cursor-pointer active:bg-gray-50 transition-colors"
        >
          <span
            class="text-sm font-medium transition-colors"
            :class="modelValue === option.value ? 'text-blue-600' : 'text-gray-700'"
          >
            {{ option.label }}
          </span>

          <div
            class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all"
            :class="modelValue === option.value ? 'border-blue-500' : 'border-gray-300'"
          >
            <div
              v-if="modelValue === option.value"
              class="w-3.5 h-3.5 bg-blue-500 rounded-full"
            />
          </div>
        </li>
      </ul>
    </div>
  </div>

</template>

<script setup lang="ts">
import type { HotelSortType } from '~~/types/filter';

interface SortOption {
  label: string
  value: HotelSortType
}

const modelValue = defineModel<HotelSortType>({ default: 'default' })

const emit = defineEmits<{
  apply: [value: HotelSortType]
}>()

const sortOptions: SortOption[] = [
  { label: 'پیش فرض', value: 'default' },
  { label: 'کمترین قیمت', value: 'price_asc' },
  { label: 'بیشترین قیمت', value: 'price_desc' }
]

const selectOption = (value: HotelSortType) => {
  modelValue.value = value
  emit('apply', value) 
}
</script>

<style scoped>
.dir-rtl {
  direction: rtl;
}
</style>
