<template>
  <!-- <HotelCardSkeleton v-if="pending" />

    <div v-else-if="error" class="flex flex-col items-center justify-center min-h-screen gap-4">
      <p class="text-red-500 text-lg">{{ error }}</p>
      <UButton @click="retry" variant="outline">تلاش مجدد</UButton>
    </div> -->
  <div class="lg:pt-5 flex flex-col">
    <section
      class="section-about flex flex-col gap-1 order-3 md:order-1 px-4 md:px-0 mb-3"
    >
      <div class="section-about__starRating flex items-center gap-2">
        <UiStarRating :rating="selectedHotel.stars" />

        <span class="text-base text-sm text-gray-4">
          {{ selectedHotel?.stars }} ستاره</span
        >
      </div>

      <h1 class="section-about__title font-bold text-gray-900">
        {{ selectedHotel.title }}
      </h1>

      <div class="section-about__description flex items-center gap-2 text-sm">
        <p class="text-gray-4 text-md">
          {{ selectedHotel?.location?.address }}
        </p>
      </div>
    </section>

    <HotelGallery
      :hotel="selectedHotel"
      class="order-2 md:order-1 mb-4 md:mb0"
    />

    <HotelNavbar :sections="navSections" gallery-id="gallery" />

    <hr class="text-gray-1 lg:hidden order-3 my-3 mx-4" />

    <div class="container mx-auto px-4 space-y-12 order-4">
      <div class="grid grid-cols-1 lg:grid-cols-11 lg:gap-25 mb-0">
        <section id="about" class="col-span-5">
          <h2 class="font-bold text-gray-4">
            معرفی {{ selectedHotel?.title }}
          </h2>
          <SectionsDescriptionContent
            :description="selectedHotel.description"
            linec-clamp="9"
            max-hight="max-h-50"
          />
        </section>

        <HotelAmenities
          class="col-span-6"
          :hotel-facilities="
            selectedHotel.amenities.filter((f) => f.type === 'hotel')
          "
          :room-facilities="
            selectedHotel.amenities.filter((f) => f.type === 'room')
          "
        />
      </div>

      <section id="rooms">
        <h2 class="font-bold mb-4 text-gray-4">
          اتاق‌های {{ selectedHotel.title }}
        </h2>

        <div
          v-if="rooms.length"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <LazyCardsHotelRoomCard
            v-for="room in rooms"
            :key="room.id"
            :room="room"
            ux
          />
        </div>
      </section>

      <HotelLocation
        :location="selectedHotel?.location"
        :title="selectedHotel?.title"
      />

      <HotelRules />

      <HotelSimilar />

      <section id="comments">
        <h2 class="font-bold mb-4 h-30">comments......</h2>
      </section>

      <SectionsLanding />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHotels } from "~/composables/useHotels";
import { useHotelRooms } from "~/composables/useHotelRooms";
import HotelGallery from "~/components/sections/hotel/HotelGallery.vue";
import HotelNavbar from "~/components/sections/hotel/HotelNavbar.vue";
import HotelAmenities from "~/components/sections/hotel/HotelAmenities.vue";
import HotelLocation from "~/components/sections/hotel/HotelLocation.vue";
import HotelRules from "~/components/sections/hotel/HotelRules.vue";
import HotelSimilar from "~/components/sections/hotel/HotelSimilar.vue";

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
