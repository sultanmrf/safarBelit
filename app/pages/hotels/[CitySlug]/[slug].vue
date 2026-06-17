<template>
  <!-- <HotelCardSkeleton v-if="pending" />

    <div v-else-if="error" class="flex flex-col items-center justify-center min-h-screen gap-4">
      <p class="text-red-500 text-lg">{{ error }}</p>
      <UButton @click="retry" variant="outline">تلاش مجدد</UButton>
    </div> -->

  <HotelNavbar :sections="navSections" />
  <HotelGallery :hotel="selectedHotel" />

  <div class="container mx-auto px-4 py-8 space-y-12">
    <section id="about">
      <h2 class="text-xl font-semibold text-gray-2">
        معرفی {{ selectedHotel?.title }}
      </h2>
      <SectionsDescriptionContent :description="selectedHotel.description" />
    </section>

    <hr class="text-gray-1" />

    <HotelAmenities
      :hotel-facilities="
        selectedHotel.amenities.filter((f) => f.type === 'hotel')
      "
      :room-facilities="
        selectedHotel.amenities.filter((f) => f.type === 'room')
      "
    />

    <hr class="text-gray-1" />

    <section id="rooms">
      <h2 class="text-xl font-bold mb-6">اتاق‌های {{ selectedHotel.title }}</h2>

      <div
        v-if="rooms.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        <LazyCardsHotelRoomCard
          v-for="room in rooms"
          :key="room.id"
          :room="room"
        />
      </div>

      <p v-else class="text-gray-400 text-center py-10">
        اتاقی برای این هتل ثبت نشده است.
      </p>
    </section>

    <!-- موقعیت -->
    <section id="location">
      <h2 class="text-xl font-bold mb-4 h-30">موقعیت مکانی</h2>
      <p class="text-gray-500 text-sm">{{ selectedHotel.address }}</p>
    </section>

    <section id="rules">
      <h2 class="text-xl font-bold mb-4 h-30">موقعیت مکانی 12</h2>
    </section>

    <section id="comments">
      <h2 class="text-xl font-bold mb-4 h-30">موقعیت مکانی 13</h2>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useHotels } from "~/composables/useHotels";
import { useHotelRooms } from "~/composables/useHotelRooms";
import HotelGallery from "~/components/sections/hotel/HotelGallery.vue";
import HotelNavbar from "~/components/sections/hotel/HotelNavbar.vue";
import DescriptionContent from "~/components/sections/DescriptionContent.vue";
import HotelAmenities from "~/components/sections/hotel/HotelAmenities.vue";

const route = useRoute();
const slug = computed(() => route.params.slug as string);

const { selectedHotel, pending, error, fetchHotelBySlug, clearSelectedHotel } =
  useHotels();
const { rooms, fetchRoomsBySlug } = useHotelRooms();

await fetchHotelBySlug(slug.value);

if (selectedHotel.value) {
  await fetchRoomsBySlug(selectedHotel.value.slug);
}

// --- Retry ---
const retry = () => fetchHotelBySlug(slug.value);

// --- Navbar Sections ---
const navSections = [
  { id: "about", label: "معرفی" },
  { id: "amenities", label: "امکانات" },
  { id: "rooms", label: "اتاق‌ها" },
  { id: "location", label: "موقعیت" },
  { id: "rules", label: "قوانین" },
  { id: "comments", label: "نظرات" },
];

useHead({
  title: computed(() => selectedHotel.value?.title ?? "هتل"),
  meta: [
    {
      name: "description",
      content: computed(() => selectedHotel.value?.description ?? ""),
    },
  ],
});

// --- Cleanup ---
onUnmounted(() => clearSelectedHotel());
</script>
