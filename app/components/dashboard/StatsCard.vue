<template>
  <UCard>
    <div class="flex justify-between items-start">
      <div class="flex-1">
        <p class="text-gray-600 text-sm font-medium">{{ title }}</p>
        <p class="text-3xl font-bold text-gray-900 mt-2">{{ value }}</p>
        <p class="text-sm mt-2 text-gray-500">{{ change }}</p>
      </div>
      <div :class="`p-3 rounded-lg bg-${color}-50`">
        <UIcon :name="icon" :class="`w-6 h-6 text-${color}-600`" />
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
defineProps({
  title: String,
  value: String,
  icon: String,
  color: String,
  change: String,
});
</script>
