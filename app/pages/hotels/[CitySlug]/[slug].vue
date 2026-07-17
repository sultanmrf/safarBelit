<template>
  <div v-if="pending" class="min-h-screen px-4 py-6">
    <HotelCardSkeleton />
  </div>

  <div
    v-else-if="error"
    class="flex min-h-screen flex-col items-center justify-center gap-4 px-4"
  >
    <p class="text-lg text-red-500">{{ error }}</p>
    <UButton variant="outline" @click="retry">تلاش مجدد</UButton>
  </div>

  <div v-else-if="selectedHotel" class="pt-5 flex flex-col">
    <UBreadcrumb :items="breadcrumbItems" class="mb-1 md:mb-6 px-3 md:px-0">
      <template #separator>
        <span class="mx-1 text-muted">/</span>
      </template>
    </UBreadcrumb>

    <section
      class="section-about flex flex-col gap-1 order-3 md:order-1 px-4 md:px-0 mb-3 mt-3 md:mt-0"
    >
      <div class="section-about__starRating flex items-center gap-2">
        <UiStarRating :rating="selectedHotel.stars" />

        <span class="text-base text-sm text-gray-4" v-if="selectedHotel.stars">
          {{ selectedHotel.stars }} ستاره
        </span>
      </div>

      <h1 class="section-about__title font-bold text-gray-900">
        {{ selectedHotel.title }}
      </h1>

      <div class="section-about__description flex items-center gap-2 text-sm">
        <p class="text-gray-4 text-md">
          {{ selectedHotel.location?.address ?? "آدرس ثبت نشده" }}
        </p>
      </div>
    </section>

    <HotelGallery :hotel="selectedHotel" class="order-2" />

    <HotelNavbar :sections="navSections" gallery-id="gallery" />

    <hr class="text-gray-1 lg:hidden order-3 my-3 mx-4" />

    <div class="container mx-auto px-4 space-y-12 order-4">
      <!-- <section class="section-details-hotel grid grid-cols-4 mx-30 mt-10">
        <div class="col-span-1 flex items-center flex-col text-xs">
          <div class="rounded-2xl w-20 h-20 bg-gray-100 border border-gray-400 mb-2">
              <IconsHaram/>
          </div>
          فاصله تا حرم:
         <span class="mt-2">5 دقیقه</span>
        </div>
     
        <div class="col-span-1 flex items-center flex-col text-xs">
          <div class="rounded-2xl w-20 h-20 bg-gray-100 border border-gray-400 mb-2 items-center flex justify-center">
              <IconsFoodMenu/>
          </div>
            منوی غذایی:
        </div>

        <div class="col-span-1 flex items-center flex-col text-xs">
          <div class="rounded-2xl w-20 h-20 bg-gray-100 border border-gray-400 mb-2 items-center flex justify-center">
              <IconsFoodMenu/>
          </div>
             تعداد اتاق‌ها:
             <span class="mt-2"> {{rooms.length }} تا</span>
        </div>

        <div class="col-span-1 flex items-center flex-col text-xs">
          <div class="rounded-2xl w-20 h-20 bg-gray-100 border border-gray-400 mb-2 items-center flex justify-center">
              <IconsRoom class="w-11 h-11"/>
          </div>
             تعداد طبقات
        </div>
      </section> -->

      <div class="grid grid-cols-1 lg:grid-cols-11 lg:gap-25 mb-0رزرو هتل mt-10">
        <section id="about" class="col-span-5">
          <h2 class="font-bold">معرفی {{ selectedHotel.title }}</h2>

          <SectionsDescriptionContent
            :description="selectedHotel.description ?? ''"
            linec-clamp="9"
            max-hight="max-h-50"
          />
        </section>

        <section id="amenities" class="col-span-6">
          <HotelAmenities
            :hotel-facilities="
              selectedHotel.amenities?.filter((facility) => facility.type === 'hotel') ??
              []
            "
            :room-facilities="
              selectedHotel.amenities?.filter((facility) => facility.type === 'room') ??
              []
            "
          />
        </section>
      </div>

      <section id="rooms">
        <h2 class="font-bold mb-4">اتاق‌های {{ selectedHotel.title }}</h2>

        <div
          v-if="rooms.length"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <LazyCardsHotelRoomCard v-for="room in rooms" :key="room.id" :room="room" ux />
        </div>

        <p v-else class="text-sm text-gray-500">اتاقی برای این هتل ثبت نشده است</p>
      </section>

      <section id="location">
        <HotelLocation :location="selectedHotel.location" :title="selectedHotel.title" />
      </section>

      <section id="rules">
        <HotelRules />
      </section>

      <SectionsFaq />
    </div>
  </div>

  <div v-else class="flex min-h-screen items-center justify-center px-4">
    <p class="text-lg text-gray-500">هتل پیدا نشد</p>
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
import { useHotelSeo } from "~/composables/seo/useHotelSeo";

const route = useRoute();
const slug = computed(() => route.params.slug as string);

const {
  selectedHotel,
  pending,
  error,
  fetchHotelBySlug,
  clearSelectedHotel,
} = useHotels();
const { rooms, fetchRoomsBySlug } = useHotelRooms();

await fetchHotelBySlug(slug.value);

if (selectedHotel.value?.slug) {
  await fetchRoomsBySlug(selectedHotel.value.slug);
}

const retry = async () => {
  await fetchHotelBySlug(slug.value);

  if (selectedHotel.value?.slug) {
    await fetchRoomsBySlug(selectedHotel.value.slug);
  }
};

const navSections = [
  { id: "about", label: "معرفی" },
  { id: "amenities", label: "امکانات" },
  { id: "rooms", label: "اتاق‌ها" },
  { id: "location", label: "موقعیت" },
  { id: "rules", label: "قوانین" },
];

const { setupSeo, breadcrumbItems } = useHotelSeo(selectedHotel, slug);
setupSeo();

onUnmounted(() => clearSelectedHotel());
</script>
