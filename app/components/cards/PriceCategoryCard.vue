<template>
  <ULink :to="link" class="text-dark-main hover:text-dark-main">
    <UCard
      :ui="{
        body: 'sm:p-0 p-0',
      }"
      class="w-[150px] h-[140px] p-0 overflow-hidden flex flex-col bg-transparent ring-0"
    >
      <NuxtImg
        :src="src"
        :alt="title"
        width="150"
        format="webp"
        class="w-full h-[100px] object-cover rounded-xl"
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
type priceProps = {
  link: string;
  src: string;
  title: string;
};

const { src, title, link } = defineProps<priceProps>();
</script>
