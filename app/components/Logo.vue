<template>
  <div
    class="icon flex items-center justify-center">
    <NuxtImg
      src="/images/logo/logo-blue.png"
      alt="سفر بلیط"
      :width="size"
      :height="size"
      format="webp"
      class="section-logo__image object-contain"
    />

    <span class="font-bold text-nowrap" :class="sizeText">{{ title }}</span>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    size?: number;
    sizeText?: string
  }>(),
  {
    title: "سفر بلیط",
    size: 50,
    sizeText: "text-xl"
  },
);
</script>
