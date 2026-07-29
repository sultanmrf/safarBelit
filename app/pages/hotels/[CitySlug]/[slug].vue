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

    <HotelGallery :hotel="selectedHotel" class="order-2" />

    <HotelNavbar :sections="navSections" gallery-id="gallery" />

    <div class="px-4 lg:px-0 space-y-12 order-4 mt-5 mt-md-10">
      <div class="grid grid-cols-12 gap-8 gap-md-4">
        <div class="col-span-12 md:col-span-8">
          <section class="section-about flex flex-col gap-1 order-3 md:order-1">
            <div class="section-about__starRating flex items-center gap-2">
              <UiStarRating :rating="selectedHotel.stars" />

              <span
                class="text-base text-sm text-gray-4"
                v-if="selectedHotel.stars"
              >
                {{ selectedHotel.stars }} ستاره
              </span>
            </div>

            <h1 class="section-about__title font-bold text-gray-900">
              {{ selectedHotel.title }}
            </h1>

            <div
              class="section-about__description flex items-center gap-2 text-sm"
            >
              <p class="text-gray-4 text-md">
                {{ selectedHotel.location?.address ?? "آدرس ثبت نشده" }}
              </p>
            </div>
          </section>

          <section
            class="section-details-hotel grid grid-cols-4 grid-rows-1 mt-10 justify-items-center lg:justify-start"
          >
            <div
              class="col-span-1 flex flex-col text-xs w-18 w-md-20 text-center"
            >
              <div
                class="rounded-2xl w-18 h-18 w-md-20 h-md-20 bg-gray-100 border border-gray-400 mb-2 items-center flex justify-center"
              >
                <IconsHaram size="xxl" />
              </div>
              فاصله تا حرم:
              <div
                v-for="distance in haramDistances"
                :key="distance.landmark"
                class="mt-2 font-semibold"
              >
                {{ distance.time }} {{ distance.timeUnit }} (پیاده)
              </div>
            </div>

            <div
              class="col-span-1 flex flex-col text-xs w-18 w-md-20 text-center"
            >
              <div
                class="rounded-2xl w-18 h-18 w-md-20 h-md-20 bg-gray-100 border border-gray-400 mb-2 items-center flex justify-center"
              >
                <IconsFoodMenu size="xxl" />
              </div>
              منوی غذایی:
              <span class="mt-2 font-semibold">
                {{ selectedHotel.foodMenuType }}</span
              >
            </div>

            <div
              class="col-span-1 flex flex-col text-xs w-18 w-md-20 text-center"
            >
              <div
                class="rounded-2xl w-18 h-18 w-md-20 h-md-20 bg-gray-100 border border-gray-400 mb-2 items-center flex justify-center"
              >
                <IconsBed size="xxl" />
              </div>
              تعداد اتاق‌ها:
              <span class="mt-2 font-semibold">
                {{ selectedHotel.roomCount }}</span
              >
            </div>

            <div
              class="col-span-1 flex flex-col text-xs w-18 w-md-20 text-center"
            >
              <div
                class="rounded-2xl w-18 h-18 w-md-20 h-md-20 bg-gray-100 border border-gray-400 mb-2 items-center flex justify-center"
              >
                <IconsRoof size="xxl" />
              </div>
              تعداد طبقات:
              <span class="mt-2 font-semibold">
                {{ selectedHotel.floorCount }}</span
              >
            </div>
          </section>
        </div>

        <div class="col-span-12 md:col-span-4 self-center">
          <form
            class="grid grid-cols-1 md:grid-cols-12 gap-5 rounded-2xl border border-gray-400 p-4"
            @submit.prevent="submitHotelSearch"
          >
            <div class="col-span-12">
              <UiInputsSearchField>
                <template #icon>
                  <NuxtImg :src="listIcons.iconUsers" class="w-4 h-4.75" />
                  <span
                    class="text-gray-2 absolute right-1 top-7 block text-nowrap"
                    >{{ filters.guests }} نفر</span
                  >
                </template>

                <template #inner>
                  <div class="flex items-center">
                    <button
                      type="button"
                      class="flex h-9 w-9 items-center justify-center border border-gray-2 rounded-r-lg bg-transparent"
                      @click="increaseGuests"
                    >
                      +
                    </button>
                    <div
                      class="flex h-9 min-w-[60px] items-center justify-center border-gray-2 border-y bg-transparent"
                    >
                      {{ filters.guests }}
                    </div>
                    <button
                      type="button"
                      class="flex h-9 w-9 items-center justify-center border border-gray-2 rounded-l-lg bg-transparent"
                      @click="decreaseGuests"
                    >
                      −
                    </button>
                  </div>
                </template>
              </UiInputsSearchField>
            </div>

            <div class="pricin col-span-12 justify-between flex">
              <p class="m-0">شروع قیمت از نفری</p>
              <span class="font-semibold text-lg text-primary"
                >{{ selectedHotel.discountPrice }} تومان
              </span>
            </div>

            <UButton
              type="submit"
              variant="solid"
              color="primary"
              class="text-center block text-md h-13 rounded-xl w-full col-span-12"
            >
              مشاهده اتاق ها و رزرو
            </UButton>
          </form>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-11 lg:gap-25 mb-5 mt-10">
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
              selectedHotel.amenities?.filter(
                (facility) => facility.type === 'hotel',
              ) ?? []
            "
            :room-facilities="
              selectedHotel.amenities?.filter(
                (facility) => facility.type === 'room',
              ) ?? []
            "
          />
        </section>
      </div>

      <section id="rooms">
        <h2 class="font-bold mb-4">اتاق‌های {{ selectedHotel.title }}</h2>

        <div
          v-if="rooms && rooms.length"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <LazyCardsHotelRoomCard
            v-for="room in filteredRooms"
            :key="room.id"
            :room="room"
            ux
          />
        </div>

        <p v-else class="text-sm text-gray-500">
          اتاقی برای این هتل ثبت نشده است
        </p>
      </section>

      <section id="location">
        <HotelLocation
          :location="selectedHotel.location"
          :title="selectedHotel.title"
        />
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
import { computed, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { useHotels } from "~/composables/useHotels";
import { useHotelRooms } from "~/composables/useHotelRooms";
import { useFilterRooms } from "~/composables/useFilterRooms";
import HotelGallery from "~/components/sections/hotel/HotelGallery.vue";
import HotelNavbar from "~/components/sections/hotel/HotelNavbar.vue";
import HotelAmenities from "~/components/sections/hotel/HotelAmenities.vue";
import HotelLocation from "~/components/sections/hotel/HotelLocation.vue";
import HotelRules from "~/components/sections/hotel/HotelRules.vue";
import { useHotelSeo } from "~/composables/seo/useHotelSeo";

const route = useRoute();
const slug = computed(() => route.params.slug as string);
const router = useRouter();

const { selectedHotel, pending, error, fetchHotelBySlug, clearSelectedHotel } =
  useHotels();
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

const { filters, filteredRooms, applyFilters, increaseGuests, decreaseGuests } =
  useFilterRooms(rooms);

const submitHotelSearch = async () => {
  applyFilters();
  await router.push({
    path: route.path,
    hash: "#rooms",
  });
};

const haramDistances = computed(() => {
  return (
    selectedHotel.value?.location?.distances?.filter(
      (distance) => distance.landmark === "حرم امام رضا",
    ) ?? []
  );
});

const listIcons = {
  iconDateIn: "/images/icons/plane-land.webp",
  iconDateOut: "/images/icons/plane-takeoff.webp",
  iconUsers: "/images/icons/tedad-nafar.webp",
  iconVillaDateIn: "/images/icons/login.webp",
  iconVillaDateOut: "/images/icons/out.webp",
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
