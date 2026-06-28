<template>
  <ClientOnly>
    <DatePicker
      v-model="model"
      v-bind="pickerConfig"
      :custom-input="customInput"
      @change="handleChange"
      :popover-auto-placement="false"
      :append-to="isMobile ? undefined : 'body'"
    />

    <template #fallback>
      <div class="hidden"></div>
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
import { computed } from "vue";
const DatePicker = defineAsyncComponent(
  () => import("vue3-persian-datetime-picker"),
);
const model = defineModel<string>();
const displayModel = ref("");

const props = defineProps<{
  customInput?: string;
  min?: string;
}>();

const getTodaySolar = () => {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    numberingSystem: "latn",
  })
    .format(new Date())
    .replace(/\//g, "/");
};

const emit = defineEmits(["change"]);
const pickerConfig = computed(() => ({
  autoSubmit: true,
  format: "YYYY-MM-DD",
  displayFormat: "jYYYY/jMM/jDD",
  min: props.min || getTodaySolar(),
  customInput: props.customInput,
  color: "#192AEA",
}));

const { isMobileOrTablet } = useDevice();
const { width } = useWindowSize();

const isMobile = computed(() => {
  if (import.meta.server) return isMobileOrTablet;
  return width.value < 1024;
});

const handleChange = (val: any) => {
  emit("change", val);
};
</script>

<style></style>
