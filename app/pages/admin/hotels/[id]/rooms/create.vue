<template>
  <HotelRoomFormEditor :hotel-id="hotelId" />
</template>

<script setup lang="ts">
import HotelRoomFormEditor from "~/components/dashboard/hotel/room/HotelRoomFormEditor.vue";

definePageMeta({ layout: "admin" });

const route = useRoute();
const hotelId = Number(route.params.id);
</script>