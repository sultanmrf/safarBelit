<template>
  <div class="icon flex items-center gap-2">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 48 48"
      fill="currentColor"
      :class="[sizeClass, iconColor, classCustom]"
      class="inline-block align-middle -top-[1px]"
    >
      <defs>
        <mask id="SVG9gDKKegE">
          <g
            fill="none"
            stroke="#fff"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="4"
          >
            <circle cx="25" cy="29" r="15" />
            <path fill="#555" d="m18 8l3-4h8.054L32 8l-7 6z" />
          </g>
        </mask>
      </defs>
      <path fill="currentColor" d="M0 0h48v48H0z" mask="url(#SVG9gDKKegE)" />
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
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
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
    xl: "w-12 h-12",
    xxl: "w-20 h-20",
  }[props.size];
});
</script>

<style></style>
