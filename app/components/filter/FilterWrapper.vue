<!-- components/filter/FilterWrapper.vue -->
<template>
  <div class="flex gap-2 overflow-x-auto p-2" dir="rtl">
    <!-- دکمه‌ها -->
    <FilterButton label="فیلترها" icon="i-heroicons-adjustments-horizontal" @click="openModal('filters')" />
    <FilterButton label="مرتب‌سازی" icon="i-heroicons-arrows-up-down" has-dropdown @click="openModal('sort')" />
    <FilterButton label="ستاره هتل" icon="i-heroicons-star" has-dropdown @click="openModal('stars')" />
    <FilterButton label="بازه قیمتی" icon="i-heroicons-banknotes" has-dropdown @click="openModal('price')" />

    <!-- ساید-اوور -->
    <!-- در موبایل side="bottom" بهترین تجربه کاربری را دارد -->
    <USlideover v-model="isModalOpen" side="bottom" class="h-[90vh]">
      <template #body>
        <component
          :is="currentComponent"
          v-bind="componentProps"
          @close="isModalOpen = false"
          @apply="handleApply"
          @clear="handleClear"
        />
      </template>
    </USlideover>
  </div>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue';
import FilterButton from './FilterButton.vue';
import StarRating from './content/StarRating.vue';
import SortOptions from './content/SortOptions.vue';
import PriceRange from './content/PriceRange.vue';

// وضعیت فیلترها (این‌ها را می‌توانی به یک Composable جداگانه منتقل کنی)
const filters = reactive({
  stars: [] as number[],
  sort: 'default',
  price: { min: undefined, max: undefined }
});

const isModalOpen = ref(false);
const currentComponent = shallowRef(null);
const componentProps = ref({});

const openModal = (type: string) => {
  switch (type) {
    case 'stars':
      currentComponent.value = StarRating;
      componentProps.value = { modelValue: filters.stars };
      break;
    case 'sort':
      currentComponent.value = SortOptions;
      componentProps.value = { modelValue: filters.sort };
      break;
    case 'price':
      currentComponent.value = PriceRange;
      componentProps.value = { modelValue: filters.price };
      break;
    default:
      currentComponent.value = null;
  }
  isModalOpen.value = true;
};

// هندل کردن اکشن‌ها
const handleApply = (value: any) => {
  console.log('فیلتر اعمال شد:', value);
  isModalOpen.value = false;
  // در اینجا می‌توانی منطق API Call یا Store را اضافه کنی
};

const handleClear = () => {
  console.log('فیلتر پاک شد');
  // بازگرداندن به مقادیر پیش‌فرض
  filters.stars = [];
  filters.sort = 'default';
  filters.price = { min: undefined, max: undefined };
};
</script>
