<template>
  <NuxtLink to="/hotels/mashhad/jahan" class="d-block">
    <UButton
      variant="solid"
      color="primary"
      class="mt-4 text-center block text-md h-13 rounded-xl w-full"
    >
      <slot />

      {{ text }}
    </UButton>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  text?: string;
}>();
</script>
