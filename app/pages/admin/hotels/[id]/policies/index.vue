<template>
  <div class="flex justify-center py-12">
    <UIcon
      name="i-heroicons-arrow-path"
      class="size-8 animate-spin text-primary"
    />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "admin" });

const route = useRoute();
const hotelId = Number(route.params.id);
const validHotel = Number.isSafeInteger(hotelId) && hotelId > 0;

await navigateTo(
  validHotel ? `/admin/hotels/${hotelId}/edit?tab=policies` : "/admin/hotels",
  { replace: true },
);
</script>
