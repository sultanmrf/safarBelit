<script setup lang="ts">
import { computed } from "vue";

interface Props {
  name?: string;
  type?: string;
  placeholder?: string;
  modelValue?: string | number | null;
  inputClass?: string;
  disabled?: boolean;
  error?: string;
  options?: string[]
}
const props = defineProps<Props>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string | number | null): void;
}>();

const model = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

let errorClass = "border border-red-600 placeholder:text-red-600 placeholder:text-[10px]";

</script>

<template>
  <div class="w-full">
    <div class="relative w-full">
      <div
        class="absolute right-3 h-[15px] top-[-3px] -translate-y-1/2 flex items-center bg-white z-[1] p-1"
      >
        <slot name="icon" />
      </div>

      <USelectMenu
        v-if="props.type === 'select'"
        v-model="model"
        :options="props.options"
        option-attribute="label"
        value-attribute="value"
        :searchable="{
          enabled: true,
          filter: (option, search) =>
            option.label.toLowerCase().includes(search.toLowerCase()),
        }"
        placeholder="انتخاب شهر"
         :class="[
          'h-14 w-full rounded-xl px-3 justify-end pe-3',
          'border border-neutral-400',
          'bg-[#F9FAFC] placeholder:text-[#BAC3CA]',
          'focus:outline-none',
          inputClass,
        ]"
      />

      <input
        v-else
        v-model="model"
        :placeholder="error ?? placeholder"
        :disabled="disabled"
        :class="[
          'h-14 w-full rounded-xl px-3',
          'bg-[#F9FAFC]',
          'focus:outline-none',
          inputClass, error ? errorClass : 'border border-neutral-400 placeholder:text-[#BAC3CA]'
        ]"
      />

      
      <div
        v-if="$slots.inner"
        class="absolute left-3 top-1/2 -translate-y-1/2 flex items-center"
      >
        <slot name="inner" />
      </div>
    </div>

    <!-- <p v-if="error" class="text-red-500 text-xs mt-1">
      {{ error }}
    </p> -->
  </div>
</template>
