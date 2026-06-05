<template>
  <<div class="icon flex items-center gap-2">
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
        fill-rule="evenodd"
        d="M16 5.25a.75.75 0 0 1 .538.228l4 4.125a.75.75 0 1 1-1.076 1.044L16.75 7.851V18a.75.75 0 0 1-1.5 0V7.85l-2.712 2.797a.75.75 0 1 1-1.076-1.044l4-4.125A.75.75 0 0 1 16 5.25m-8 0a.75.75 0 0 1 .75.75v10.15l2.712-2.797a.75.75 0 1 1 1.076 1.044l-4 4.125a.75.75 0 0 1-1.076 0l-4-4.125a.75.75 0 1 1 1.076-1.044l2.712 2.796V6A.75.75 0 0 1 8 5.25"
        clip-rule="evenodd"
      />
    </svg>

    <span v-if="text" :class="textClass" class="text-white">
      {{ text }}
    </span>
  </div>>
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
