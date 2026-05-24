<!-- components/filter/content/PriceRange.vue -->
<template>
  <div class="price-filter flex flex-col h-full">
    <!-- هدر -->
    <div class="flex items-center justify-between px-4 py-3 border-b border-gray-200">
      <button class="p-1" @click="$emit('close')">
        <UIcon name="i-heroicons-x-mark" class="w-5 h-5 text-gray-500" />
      </button>
      <h2 class="text-base font-semibold text-gray-900">
        بازه قیمتی
      </h2>
      <span class="w-5" />
    </div>

    <!-- بدنه -->
    <div class="flex-1 px-4 py-4 space-y-4">
      <!-- ورودی‌ها -->
      <div class="grid grid-cols-2 gap-3">
        <div class="flex flex-col gap-1">
          <span class="text-xs text-gray-500">حداقل قیمت (تومان)</span>
          <UInput
            v-model="minLocal"
            type="number"
            inputmode="numeric"
            placeholder="از"
          />
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-xs text-gray-500">حداکثر قیمت (تومان)</span>
          <UInput
            v-model="maxLocal"
            type="number"
            inputmode="numeric"
            placeholder="تا"
          />
        </div>
      </div>

      <!-- رنج‌های پیشنهادی -->
      <div class="space-y-2">
        <p class="text-xs text-gray-500">
          رنج‌های پیشنهادی
        </p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="preset in presets"
            :key="preset.label"
            type="button"
            class="rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-700 bg-white transition-colors"
            @click="applyPreset(preset)"
          >
            {{ preset.label }}
          </button>
        </div>
      </div>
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
type RangeValue = {
  min?: number;
  max?: number;
};

const props = defineProps<{
  modelValue?: RangeValue;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: RangeValue): void;
  (e: 'apply', value: RangeValue): void;
  (e: 'clear'): void;
  (e: 'close'): void;
}>();

const minLocal = ref<string>(props.modelValue?.min?.toString() ?? '');
const maxLocal = ref<string>(props.modelValue?.max?.toString() ?? '');

const presets = [
  { label: 'تا ۵۰۰ هزار', min: 0, max: 500_000 },
  { label: '۵۰۰ تا ۱ میلیون', min: 500_000, max: 1_000_000 },
  { label: '۱ تا ۲ میلیون', min: 1_000_000, max: 2_000_000 }
];

const sync = () => {
  const value: RangeValue = {
    min: minLocal.value ? Number(minLocal.value) : undefined,
    max: maxLocal.value ? Number(maxLocal.value) : undefined
  };
  emit('update:modelValue', value);
};

watch([minLocal, maxLocal], sync);

const applyPreset = (preset: { min?: number; max?: number }) => {
  minLocal.value = preset.min?.toString() ?? '';
  maxLocal.value = preset.max?.toString() ?? '';
  sync();
};

const clear = () => {
  minLocal.value = '';
  maxLocal.value = '';
  emit('update:modelValue', {});
  emit('clear');
};

const apply = () => {
  sync();
  emit('apply', {
    min: minLocal.value ? Number(minLocal.value) : undefined,
    max: maxLocal.value ? Number(maxLocal.value) : undefined
  });
};
</script>
