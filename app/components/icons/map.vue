<template>
  <div class="icon flex items-center gap-2">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="currentColor"
      :class="[sizeClass, iconColor, classCustom]"
      class="inline-block align-middle -top-[1px]"
    >
      <path
        fill="currentColor"
        d="M12 12q.825 0 1.413-.587T14 10t-.587-1.412T12 8t-1.412.588T10 10t.588 1.413T12 12m0 10q-4.025-3.425-6.012-6.362T4 10.2q0-3.75 2.413-5.975T12 2t5.588 2.225T20 10.2q0 2.5-1.987 5.438T12 22"
      />
    </svg>

    <span v-if="text" :class="textClass" class="text-white">
      {{ text }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    size?: "xs" | "sm" | "md" | "lg";
    text?: string;
    textClass?: string;
    iconColor?: string;
    classCustom?: string;
  }>(),
  {
    size: "md",
    text: "",
    textClass: "text-white",
    iconColor: "text-dark-main",
    classCustom: "",
  },
);

const sizeClass = computed(() => {
  return {
    xs: "w-4 h-4",
    sm: "w-5 h-5",
    md: "w-7 h-7",
    lg: "w-9 h-9",
  }[props.size];
});
</script>

<style></style>
