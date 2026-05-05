<template>
  <ULink :to="link" class="text-dark-main hover:text-dark-main">
    <UCard
      :ui="{
        body: 'sm:p-0 p-0',
      }"
      class="w-[120px] h-[180px] p-0 overflow-hidden flex flex-col bg-white ring-0"
    >
      <NuxtImg
        :src="src"
        :alt="title"
        width="120"
        format="webp"
        class="w-full h-[150px] object-cover rounded-xl"
      />
      <div class="flex items-center justify-center flex-1">
        <span class="text-md font-medium text-gray-10 mt-2">
          {{ title }}
        </span>
      </div>
    </UCard>
  </ULink>
</template>

<script setup lang="ts">
type cityProps = {
  link: string;
  src: string;
  title: string;
};

const { src, title, link } = defineProps<cityProps>();
</script>
