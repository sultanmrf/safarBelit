<template>
  <div class="flex flex-col h-full bg-white">
    <div class="flex-1">
      <!-- بخش بصری جایگزین نمودار (Histogram Placeholder) -->
      <div class="flex items-end justify-between h-20 gap-1 px-2 mb-2">
        <div
          v-for="i in 25"
          :key="i"
          class="flex-1 bg-blue-100 rounded-t-sm transition-all duration-500"
          :style="{ height: `${Math.random() * 80 + 20}%` }"
        ></div>
      </div>

      <!-- Range Slider اصلی -->
      <div class="relative px-2">
        <USlider
          v-model="range"
          :min="minLimit"
          :max="maxLimit"
          :step="100000"
          size="lg"
          class="price-slider"
        />
      </div>

      <!-- نمایش مقادیر انتخاب شده -->
      <div class="flex justify-between mt-6">
        <div
          class="flex flex-col items-center flex-1 p-3 bg-gray-50 rounded-2xl border border-gray-100"
        >
          <span class="text-[10px] text-gray-500 mb-1">تا قیمت</span>
          <div class="flex items-center gap-1">
            <span class="font-bold text-gray-900">{{
              formatPrice(range[1])
            }}</span>
            <span class="text-[10px] text-gray-400">تومان</span>
          </div>
        </div>

        <div class="flex items-center px-4 text-gray-300">
          <UIcon name="i-heroicons-minus" />
        </div>

        <div
          class="flex flex-col items-center flex-1 p-3 bg-gray-50 rounded-2xl border border-gray-100"
        >
          <span class="text-[10px] text-gray-500 mb-1">از قیمت</span>
          <div class="flex items-center gap-1">
            <span class="font-bold text-gray-900">{{
              formatPrice(range[0])
            }}</span>
            <span class="text-[10px] text-gray-400">تومان</span>
          </div>
        </div>
      </div>
    </div>

    <div class="flex items-center gap-3" v-if="prop.filterType !== 'filters'">
      <UButton
        variant="outline"
        color="error"
        class="px-6 py-2.5 mt-4 h-13 rounded-xl border-red-200  text-nowrap text-red-500 font-medium"
        @click="resetRange"
      >
        حذف فیلتر
      </UButton>

      
      <UButton
        variant="solid"
        color="primary"
        class="px-6 py-2.5 mt-4 h-13 rounded-xl text-center  text-nowrap justify-center w-full font-medium"
        @click="applyPricin"
      >
        مشاهده ۱۲۳ نتیجه
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">

const minLimit = 30000;
const maxLimit = 5000000;

// استفاده از defineModel برای ارتباط دوطرفه با والد (آرایه‌ای شامل حداقل و حداکثر)
const range = defineModel<[number, number]>({
  default: [440000, 5000000],
});

const prop = defineProps<{ filterType?: "filters" | "stars" | "sort" | "price" | "search"}>();

const emit = defineEmits<{
  apply: [value: [number, number]];
}>();

const formatPrice = (value: number) => {
  return value.toLocaleString("fa-IR");
};

const resetRange = () => {
  range.value = [minLimit, maxLimit];
};

const applyPricin = () => {
  emit("apply", range.value);
};
</script>

<style scoped>
.dir-rtl {
  direction: rtl;
}

/* سفارشی‌سازی اسلایدر برای شباهت بیشتر به طرح */
:deep(.price-slider) {
  --ui-primary: #3b82f6; /* رنگ آبی برند شما */
}

/* افکت روی میله‌های دمو وقتی اسلایدر تغییر می‌کند (اختیاری) */
.bg-blue-100 {
  opacity: 0.6;
}
</style>
