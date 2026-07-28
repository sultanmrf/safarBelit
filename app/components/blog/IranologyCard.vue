<template>
  <NuxtLink to="#" class="flex flex-col items-center gap-2">
    <NuxtImg
      :src="src"
      :alt="title"
      format="webp"
      class="w-[150px] h-[140px] object-cover rounded-xl ring-2 ring-gray-100"
      width="130"
      height="100"
      loading="lazy"
    />
    <h3
      class="text-xs md:text-sm font-medium text-gray-800 text-center leading-relaxed"
    >
      {{ title }}
    </h3>
  </NuxtLink>
</template>

<script setup lang="ts">
type IranologyCardProps = {
  src: string;
  title: string;
};

defineProps<IranologyCardProps>();
</script>
