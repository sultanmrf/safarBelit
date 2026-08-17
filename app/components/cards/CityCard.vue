<template>
  <ULink :to="link" class="text-dark-main hover:text-dark-main w-max block">
    <UCard
      :ui="{ body: 'sm:p-0 p-0' }"
      class="p-0 overflow-hidden flex flex-col bg-white ring-0 w-max"
    >
      <NuxtImg
        :src="src"
        :alt="title"
        format="webp"
        loading="lazy"
        decoding="async"
        class="w-[100px] h-[130px] md:w-[180px] md:h-[250px] object-cover rounded-xl"
      />

      <div class="flex items-center justify-center py-2 px-1">
        <h3 class="text-sm font-semibold text-gray-900 text-center truncate">
          {{ title }}
        </h3>
      </div>
    </UCard>
  </ULink>
</template>

<script setup lang="ts">
type CityProps = {
  link: string;
  src: string;
  title: string;
};

defineProps<CityProps>();
</script>
