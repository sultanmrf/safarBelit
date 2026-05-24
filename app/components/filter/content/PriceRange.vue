<!-- components/filter/content/StarRating.vue -->
<template>
  <div class="star-filter flex flex-col h-full">
    <!-- هدر -->
    <div class="flex items-center justify-between px-4 py-3 border-b border-gray-200">
      <button class="p-1" @click="$emit('close')">
        <UIcon name="i-heroicons-x-mark" class="w-5 h-5 text-gray-500" />
      </button>
      <h2 class="text-base font-semibold text-gray-900">
        ستاره هتل
      </h2>
      <!-- spacer برای تراز وسط عنوان -->
      <span class="w-5" />
    </div>

    <!-- بدنه -->
    <div class="flex-1 px-4 py-4 space-y-3">
      <div class="grid grid-cols-2 gap-3">
        <button
          v-for="option in topOptions"
          :key="option.value"
          type="button"
          class="flex flex-col items-start justify-center rounded-lg border px-4 py-3 transition-colors"
          :class="isSelected(option.value) ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'"
          @click="toggle(option.value)"
        >
          <span class="text-sm font-medium text-gray-900">
            {{ option.label }}
          </span>
          <span class="mt-1 text-xs text-gray-500">
            هتل
          </span>
        </button>
      </div>

      <button
        type="button"
        class="flex flex-col items-start justify-center rounded-lg border px-4 py-3 transition-colors w-full"
        :class="isSelected(bottomOption.value) ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'"
        @click="toggle(bottomOption.value)"
      >
        <span class="text-sm font-medium text-gray-900">
          {{ bottomOption.label }}
        </span>
        <span class="mt-1 text-xs text-gray-500">
          هتل
        </span>
      </button>
    </div>

    <!-- فوتر -->
    <div class="flex gap-3 px-4 py-3 border-t border-gray-200">
      <UButton
        color="neutral"
        variant="outline"
        class="flex-1 border-gray-300 text-red-500"
        @click="clear"
      >
        حذف فیلتر
      </UButton>
      <UButton
        color="primary"
        class="flex-1"
        @click="apply"
      >
        مشاهده نتیجه
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue?: number[]; // مثلا [3,4,5]
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: number[]): void;
  (e: 'apply', value: number[]): void;
  (e: 'clear'): void;
  (e: 'close'): void;
}>();

const selected = ref<number[]>(props.modelValue ?? []);

const topOptions = [
  { label: '۴ ستاره', value: 4 },
  { label: '۵ ستاره', value: 5 }
];

const bottomOption = { label: '۳ ستاره و کمتر', value: 3 };

const isSelected = (value: number) => selected.value.includes(value);

const toggle = (value: number) => {
  if (isSelected(value)) {
    selected.value = selected.value.filter(v => v !== value);
  } else {
    selected.value = [...selected.value, value];
  }
  emit('update:modelValue', selected.value);
};

const clear = () => {
  selected.value = [];
  emit('update:modelValue', []);
  emit('clear');
};

const apply = () => {
  emit('apply', selected.value);
};
</script>

<style scoped>
/* .flex flex-col items-start justify-center rounded-lg border px-4 py-3 transition-colors {
  @apply ;
} */
</style>
