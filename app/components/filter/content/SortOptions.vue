<!-- components/filter/content/SortOptions.vue -->
<template>
  <div class="sort-filter flex flex-col h-full">
    <!-- هدر -->
    <div class="flex items-center justify-between px-4 py-3 border-b border-gray-200">
      <button class="p-1" @click="$emit('close')">
        <UIcon name="i-heroicons-x-mark" class="w-5 h-5 text-gray-500" />
      </button>
      <h2 class="text-base font-semibold text-gray-900">
        مرتب‌سازی
      </h2>
      <span class="w-5" />
    </div>

    <!-- بدنه -->
    <div class="flex-1 divide-y divide-gray-200">
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        class="flex items-center justify-between w-full px-4 py-3 text-right"
        @click="select(option.value)"
      >
        <div class="flex items-center gap-3">
          <!-- رادیو سفارشی -->
          <span
            class="flex items-center justify-center w-5 h-5 rounded-full border"
            :class="isSelected(option.value) ? 'border-blue-500' : 'border-gray-300'"
          >
            <span
              v-if="isSelected(option.value)"
              class="w-3 h-3 rounded-full bg-blue-500"
            />
          </span>
          <span class="text-sm text-gray-900">
            {{ option.label }}
          </span>
        </div>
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
  modelValue?: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | undefined): void;
  (e: 'apply', value: string | undefined): void;
  (e: 'clear'): void;
  (e: 'close'): void;
}>();

const selected = ref<string | undefined>(props.modelValue ?? 'default');

const options = [
  { label: 'پیش‌فرض', value: 'default' },
  { label: 'کمترین قیمت', value: 'price_asc' },
  { label: 'بیشترین قیمت', value: 'price_desc' }
];

const isSelected = (value: string) => selected.value === value;

const select = (value: string) => {
  selected.value = value;
  emit('update:modelValue', selected.value);
};

const clear = () => {
  selected.value = undefined;
  emit('update:modelValue', undefined);
  emit('clear');
};

const apply = () => {
  emit('apply', selected.value);
};
</script>
