<template>
  <ClientOnly>
    <DatePicker
      :model-value="pickerValue"
      v-bind="pickerConfig"
      :popover-auto-placement="false"
      :append-to="pickerAppendTo"
      @update:model-value="handleUpdateModelValue"
      @change="handleChange"
    />

    <template #fallback>
      <div class="hidden"></div>
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, watch } from "vue";

const DatePicker = defineAsyncComponent(
  () => import("vue3-persian-datetime-picker"),
);

const model = defineModel<string>();

const props = defineProps<{
  customInput?: string;
  min?: string;
  appendTo?: string;
}>();

const emit = defineEmits<{
  change: [value: string];
}>();

const pickerValue = computed(() => toGregorianDate(model.value));

const pickerConfig = computed(() => ({
  autoSubmit: true,
  format: "YYYY-MM-DD",
  inputFormat: "YYYY-MM-DD",
  displayFormat: "jYYYY/jMM/jDD",
  min: toGregorianDate(props.min) || getTodayGregorianDate(),
  customInput: props.customInput,
  color: "var(--primary-color)",
}));

const { isMobileOrTablet } = useDevice();
const { width } = useWindowSize();

const isMobile = computed(() => {
  if (import.meta.server) return isMobileOrTablet;
  return width.value < 1024;
});

const pickerAppendTo = computed(() => {
  if (props.appendTo !== undefined) return props.appendTo || undefined;
  return isMobile.value ? undefined : "body";
});

type MomentLike = {
  format: (format: string) => string;
};

const isMomentLike = (value: unknown): value is MomentLike =>
  typeof value === "object" &&
  value !== null &&
  "format" in value &&
  typeof value.format === "function";

const handleUpdateModelValue = (value: unknown) => {
  model.value = toGregorianDate(typeof value === "string" ? value : "");
};

const handleChange = (value: unknown) => {
  if (isMomentLike(value)) {
    emit("change", toGregorianDate(value.format("YYYY-MM-DD")));
    return;
  }

  emit("change", toGregorianDate(model.value));
};

watch(
  model,
  (value) => {
    const gregorian = toGregorianDate(value);
    if (gregorian && value !== gregorian) {
      model.value = gregorian;
    }
  },
  { immediate: true },
);
</script>
