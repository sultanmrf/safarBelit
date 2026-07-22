<template>
  <NuxtImg
    src="/images/icons/roof.webp"
    alt="filter"
    format="webp"
    class="object-cover"
    :class="sizeClass"
  />
</template>

<script setup lang="ts">

const props = withDefaults(
  defineProps<{
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
  }>(),
  {
    size: "md",
  },
);

const sizeClass = computed(() => {
  return {
    xs: "w-4 h-4",
    sm: "w-5 h-5",
    md: "w-7 h-7",
    lg: "w-9 h-9",
    xl: "w-12 h-12",
    xxl: "w-15 h-15",
  }[props.size];
});

</script>

