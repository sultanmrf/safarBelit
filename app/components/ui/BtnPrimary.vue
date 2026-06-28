<template>
  <NuxtLink :to="link" class="d-block">
    <UButton
      variant="solid"
      color="primary"
      class="mt-4 text-center block text-md h-13 rounded-xl w-full"
      :class="classBtn"
    >
      <slot />

      {{ text }}
    </UButton>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  text?: string;
  classBtn?: string;
  link?: string;
}>();
</script>
