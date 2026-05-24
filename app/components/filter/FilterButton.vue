
<template>
  <UButton
    color="neutral"
    variant="outline"
    class="rounded-lg px-4 py-2"
    @click="$emit('click')"
  >
    <!-- <UIcon :name="icon" class="w-4 h-4" /> -->
    <span>{{ label }}</span>
    <!-- <UIcon v-if="hasDropdown" name="i-heroicons-chevron-down" class="w-3 h-3" /> -->
  </UButton>
</template>

<script setup lang="ts">
defineProps<{ label: string; icon: string; hasDropdown?: boolean }>();
defineEmits(['click']);
</script>
