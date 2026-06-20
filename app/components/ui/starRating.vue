<template>
  <div class="flex items-center">
    <IconsStar
      v-for="i in rating"
      :key="i"
      size="xs"
      icon-color="text-yellow-300"
    />
  </div>
</template>

<script setup lang="ts">
interface Props {
  rating: number;
}

const props = withDefaults(defineProps<Props>(), {
  rating: 5,
});
</script>
