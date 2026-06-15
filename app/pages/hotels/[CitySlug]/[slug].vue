<template>
  <div>
    <!-- Loading State -->
    <HotelDetailSkeleton v-if="pending" />

    <!-- Error State -->
    <div v-else-if="error" class="flex flex-col items-center justify-center min-h-screen gap-4">
      <p class="text-red-500 text-lg">{{ error }}</p>
      <UButton @click="retry" variant="outline">تلاش مجدد</UButton>
    </div>

    <!-- Content -->
    <template v-else-if="selectedHotel">
      <HotelGallery :hotel="selectedHotel" />
      <HotelNavbar :sections="navSections" />

      <div class="container mx-auto px-4 py-8 space-y-12">
        <!-- اتاق‌ها -->
        <section id="rooms">
          <h2 class="text-xl font-bold mb-6">اتاق‌های {{ selectedHotel.title }}</h2>

          <div
            v-if="rooms.length"
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            <HotelRoomCard
              v-for="room in rooms"
              :key="room.id"
              :room="room"
            />
          </div>

          <p v-else class="text-gray-400 text-center py-10">
            اتاقی برای این هتل ثبت نشده است.
          </p>
        </section>

        <!-- درباره هتل -->
        <section id="about">
          <h2 class="text-xl font-bold mb-4">درباره هتل</h2>
          <p class="text-gray-600 leading-8 text-sm">
            {{ selectedHotel.description }}
          </p>
        </section>

        <!-- امکانات -->
        <section id="amenities">
          <h2 class="text-xl font-bold mb-4">امکانات</h2>
          <ul class="flex flex-wrap gap-3">
            <li
              v-for="amenity in selectedHotel.amenities"
              :key="amenity"
              class="bg-gray-100 text-gray-700 text-sm px-4 py-2 rounded-full"
            >
              {{ amenity }}
            </li>
          </ul>
        </section>

        <!-- موقعیت -->
        <section id="location">
          <h2 class="text-xl font-bold mb-4">موقعیت مکانی</h2>
          <p class="text-gray-500 text-sm">{{ selectedHotel.address }}</p>
        </section>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useHotels } from '~/composables/useHotels'
import { useHotelRooms } from '~/composables/useHotelRooms'

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const { selectedHotel, pending, error, fetchHotelBySlug, clearSelectedHotel } = useHotels()
const { rooms, getBySlug } = useHotelRooms()

await fetchHotelBySlug(slug.value)

if (selectedHotel.value) {
  await getBySlug(selectedHotel.value.id)
}

// --- Retry ---
const retry = () => fetchHotelBySlug(slug.value)

// --- Navbar Sections ---
const navSections = [
  { id: 'rooms',     label: 'اتاق‌ها' },
  { id: 'about',     label: 'درباره هتل' },
  { id: 'amenities', label: 'امکانات' },
  { id: 'location',  label: 'موقعیت' },
]

useHead({
  title: computed(() => selectedHotel.value?.title ?? 'هتل'),
  meta: [
    {
      name: 'description',
      content: computed(() => selectedHotel.value?.description ?? ''),
    },
  ],
})

// --- Cleanup ---
onUnmounted(() => clearSelectedHotel())
</script>
