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
<g fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" d="M2 22h20"/><path stroke-linejoin="round" d="M18 9h-4c-2.482 0-3 .518-3 3v10h10V12c0-2.482-.518-3-3-3Z"/><path stroke-linejoin="round" d="M15 22H3V5c0-2.482.518-3 3-3h6c2.482 0 3 .518 3 3v4"/><path stroke-linecap="round" d="M3 6h3m-3 4h3m-3 4h3m9-1h2m-2 3h2"/><path stroke-linecap="round" stroke-linejoin="round" d="M16 22v-3"/></g>
    </svg>

    <span v-if="text" :class="textClass" class="text-dark-main">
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
