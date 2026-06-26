<template>
  <div
    class="p-4 rounded-lg border-2"
    :class="`border-${color}-200 bg-${color}-50`"
  >
    <p class="text-gray-600 text-sm font-medium">{{ label }}</p>
    <p class="text-2xl font-bold mt-2" :class="`text-${color}-600`">
      {{ count }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps({
  label: String,
  count: [String, Number],
  color: String,
});
</script>
