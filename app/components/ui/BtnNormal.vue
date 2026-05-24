<template>
  <NuxtLink to="/hotels/mashhad/jahan" class="d-block">
    <UButton to="/hotels"  color="neutral" variant="outline">
      {{ text }}
    </UButton>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  text?: string;
}>();
</script>
