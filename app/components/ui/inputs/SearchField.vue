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
  options?: string[];

}
const props = defineProps<Props>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string | number | null): void;
}>();

const model = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

import type { SelectMenuItem } from "@nuxt/ui";
import type { error } from "#build/ui";
import { icon } from "leaflet";

const items = ref<SelectMenuItem[]>([
  {
    label: "مشهد",
    id: "backlog",
  },
  {
    label: "تهران",
    id: "todo",
  },
  {
    label: "شیراز",
    id: "in_progress",
  },
  {
    label: "کیش",
    id: "done",
  },
]);

let errorClass = "border border-red-600 placeholder:text-[12px]";
</script>

<template>
  <div class="w-full">
    <div class="relative w-full">
      <div
        class="absolute right-3 h-3.75 -top-0.75 -translate-y-1/2 flex items-center bg-white z-1 p-1"
      >
        <slot name="icon" />
      </div>

      <USelectMenu
        v-if="props.type === 'select'"
        v-model="model"
        value-key="id"
        :items="items"
        :trailing-icon="false"
        :placeholder="placeholder"
        :search-input="{
          placeholder: 'انتخاب شهر یا هتل',
        }"
        :class="[
          'h-14 w-full text-xs rounded-xl px-3 justify-end pe-3',
          'bg-[#F9FAFC]',
          'focus:outline-none',
          inputClass,
          error ? errorClass : 'border border-neutral-400 ',
        ]"
      />

      <input
        v-else
        v-model="model"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="[
          'h-14 w-full text-xs rounded-xl px-3',
          'bg-[#F9FAFC]',
          'focus:outline-none',
          inputClass,
          error ? errorClass : 'border border-neutral-400 placeholder:text-sm ',
        ]"
      />

      <div
        v-if="$slots.inner"
        class="absolute left-3 top-1/2 -translate-y-1/2 flex items-center"
      >
        <slot name="inner" />
      </div>
    </div>

    <p v-if="error" class="text-red-500 text-xs mt-1">
      {{ error }}
    </p>
  </div>
</template>
