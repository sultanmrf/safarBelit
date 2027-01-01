<template>
  <UCard
    aria-hidden="true"
    :ui="{ body: 'sm:p-0 p-0' }"
    class="w-max shrink-0 overflow-hidden bg-white p-0 ring-0"
  >
    <USkeleton class="h-[130px] w-[100px] rounded-xl md:h-[250px] md:w-[180px]" />
    <div class="flex items-center justify-center px-1 py-2">
      <USkeleton class="h-5 w-14 rounded-md" />
    </div>
  </UCard>
</template>

<script setup lang="ts">
</script>
