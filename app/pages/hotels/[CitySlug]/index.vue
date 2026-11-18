<script setup lang="ts">
import BookingSummaryCard from "~/components/cards/BookingSummaryCard.vue";
import type { Hotel } from "~~/types/hotel";
import type { HotelFilters } from "~~/types/filter";
import HotelCardSkeleton from "~/components/skeleton/HotelCardSkeleton.vue";
import { useCitySeo } from "~/composables/seo/useCitySeo";
import HotelCardLg from "~/components/cards/HotelCardLg.vue";
import HeroBanner from "~/components/sections/hotel/HeroBanner.vue";
import { SearchType } from "~~/types/search";

definePageMeta({
  layout: false,
});

const content = {
  title: "اجاره ویلا، آنلاین و مطمئن در سفر بلیط",
  descrition:
    "سفر همیشه با خودش یک «حال خوش» داره، با لبریز از انرژی هستی و دل به جاده می‌زنی یا سفر می‌کنی تا این «حال خوش» را در جایی دورتر و زیر آسمانی آبی‌تر پیدا کنی. اگر اینجایی، یعنی به دنبال همین «حال خوش سفر» آمده‌ای! اینجا دستت برای اجاره ویلا در هر جای ایران، از شمال تا جنوب، از شرق تا غرب ایران زیبا و با هر امکاناتی باز است؛ به فکر اجاره ویلا در شمال برای خوشگذرانی لب دریا هستی؟ یک کلبه جنگلی دنج یا ویلا استخردار برای سفر با دوستان می‌خواهی؟…",
};

const route = useRoute();
const citySlug = computed(() => route.params.CitySlug as string);

const { setupSeo, breadcrumbItems } = useCitySeo(citySlug);
setupSeo();

const { filters, resetFilters, priceRange, DEFAULTS } = useFilters();

const { hotels, pending, error, fetchInitialHotels, filterHotels } =
  useHotels();

const filterItems = [
  { label: "جستجوی نام هتل", slot: "search" },
  { label: "بازه قیمتی", slot: "price" },
  { label: "ستاره هتل", slot: "stars" },
  { label: "تعداد تخت", slot: "beds" },
  { label: "نوع هتل", slot: "types" },
];

const openItems = filterItems.map((_, index) => String(index));

const toHotelFilters = (): HotelFilters => ({
  search: filters.search || undefined,
  starRating: filters.starRating?.length ? filters.starRating : undefined,
  bedCount: filters.bedCount?.length ? filters.bedCount : undefined,
  types: filters.types?.length ? filters.types : undefined,
  price_min: filters.price_min ?? undefined,
  price_max: filters.price_max ?? undefined,
});

await fetchInitialHotels();

const runSearch = async () => {
  await filterHotels(toHotelFilters());
};

const hotelTypeLabels: Record<string, string> = {
  apartment: "هتل آپارتمان",
  suite: "سوئیت",
  "private-home": "منزل شخصی",
};

const bedCountChipLabel = (count: number) =>
  count === 5 ? "۵ تخته و بیشتر" : `${count.toLocaleString("fa-IR")} تخته`;

const selectedFilterChips = computed(() => {
  const chips: Array<{ label: string; onRemove: () => void | Promise<void> }> =
    [];

  if (filters.starRating?.length) {
    filters.starRating.forEach((star: number) => {
      chips.push({
        label: `${star} ستاره`,
        onRemove: async () => {
          filters.starRating = filters.starRating.filter(
            (item: number) => item !== star,
          );
          await runSearch();
        },
      });
    });
  }

  if (filters.bedCount?.length) {
    filters.bedCount.forEach((count: number) => {
      chips.push({
        label: bedCountChipLabel(count),
        onRemove: async () => {
          filters.bedCount = filters.bedCount.filter(
            (item: number) => item !== count,
          );
          await runSearch();
        },
      });
    });
  }

  if (filters.types?.length) {
    filters.types.forEach((type: string) => {
      chips.push({
        label: hotelTypeLabels[type] ?? type,
        onRemove: async () => {
          filters.types = filters.types.filter((t: string) => t !== type);
          await runSearch();
        },
      });
    });
  }

  if (filters.search) {
    chips.push({
      label: `نام: ${filters.search}`,
      onRemove: async () => {
        filters.search = "";
        await runSearch();
      },
    });
  }

  const hasCustomPrice =
    filters.price_min !== undefined &&
    filters.price_max !== undefined &&
    (filters.price_min !== DEFAULTS.priceMin ||
      filters.price_max !== DEFAULTS.priceMax);

  if (hasCustomPrice) {
    chips.push({
      label: `${filters.price_min?.toLocaleString(
        "fa-IR",
      )} تا ${filters.price_max?.toLocaleString("fa-IR")} تومان`,
      onRemove: async () => {
        filters.price_min = DEFAULTS.priceMin;
        filters.price_max = DEFAULTS.priceMax;
        await runSearch();
      },
    });
  }

  return chips;
});

const handleResetFilters = async () => {
  resetFilters();
  await runSearch();
};

const mapHotelCard = (hotel: Hotel) => ({
  title: hotel.title ?? hotel.title,
  thumbnail: hotel.thumbnail ?? hotel.thumbnail,
  city: hotel.city ?? hotel.city,
  slug: hotel.slug ?? hotel.slug,
  stars: hotel.stars,
  rating: hotel.rating,
  reviewCount: hotel.reviewCount ?? hotel.reviewCount ?? 0,
  address: hotel.location?.address,
  amenities: hotel.amenities ?? hotel.amenities ?? [],
  price: hotel.price,
  discountPrice: hotel.discountPrice ?? hotel.discountPrice,
  discountPercentage: hotel.discountPercentage ?? hotel.discountPercentage,
});

let banners = [
  {
    src: "/images/banners/banner-mashhad.webm",
    link: "/hotels",
  },
];

const storyItems = [
  {
    src: "/images/cities/tehran.jpg",
    label: "تهران",
    link: "https://example.com/tehran",
    video: "/videos/tehran.mp4",
  },
  {
    src: "/images/cities/shomal.jpg",
    label: "شمال",
    link: "https://example.com/shomal",
    video: "/videos/shomal.mp4",
  },
  {
    src: "/images/cities/shiraz.jpg",
    label: "شیراز",
    link: "https://example.com/shiraz",
    video: "/videos/shiraz.mp4",
  },
  {
    src: "/images/cities/mashhad.jpg",
    label: "مشهد",
    link: "https://example.com/mashhad",
    video: "/videos/mashhad.mp4",
  },
  {
    src: "/images/cities/kish.jpg",
    label: "کیش",
    link: "https://example.com/kish",
    video: "/videos/kish.mp4",
  },
  {
    src: "/images/cities/geshm.jpg",
    label: "قشم",
    link: "https://example.com/geshm",
    video: "/videos/geshm.mp4",
  },
];

let linkStorySelected = ref();

const STORY_VIDEO = "/videos/gang.mp4";
const isStoryOpen = ref(false);
const activeStory = ref<string | null>(null);
const openStory = (label: string) => {
  activeStory.value = label;
  linkStorySelected.value = storyItems.find((itme) =>
    itme?.label === label ? itme.link : "",
  )?.link;
  isStoryOpen.value = true;
};
const closeStory = () => {
  isStoryOpen.value = false;
  activeStory.value = null;
};
</script>

<template>
  <NuxtLayout name="default">
    <template #hero>
      <div class="h-80 hidden lg:block">
        <HeroBanner />
        <SearchBox class="relative z-20 -top-28" :search-type="SearchType.HOTEL" />
      </div>
    </template>

    <div class="px-4 lg:px-12 mt-20 lg:mt-6">

      <BookingSummaryCard class="lg:hidden my-4 pt-4" />

      <UBreadcrumb :items="breadcrumbItems" class="mb-6">
        <template #separator>
          <span class="mx-1 text-muted">/</span>
        </template>
      </UBreadcrumb>

      <SectionsBanner />

      <!-- <div class="mb-6">
        <div class="flex gap-4 overflow-x-auto scrollbar-hide pb-1 justify-start lg:justify-between">
          <div v-for="item in storyItems" :key="item.label" class="flex flex-col items-center shrink-0 cursor-pointer"
            @click="openStory(item.label)">
            <div class="p-[3px] rounded-full bg-primary ">
              <div class="p-[4px] rounded-full bg-white">
                <img :src="item.src" :alt="item.label" class="w-[100px] h-[100px] rounded-full object-cover" />
              </div>
            </div>
            <span class="mt-1.5 text-xs md:text-sm text-dark-main font-medium">{{ item.label }}</span>
          </div>
        </div>
      </div> -->

      <FilterWrapper />

      <UModal v-model:open="isStoryOpen" :ui="{
        overlay: 'bg-black/70 backdrop-blur-sm',
        content: 'rounded-2xl overflow-hidden w-full sm:max-w-lg',
      }">
        <template #content>
          <div class="relative w-full bg-black" dir="rtl">
            <div class="flex items-center justify-between p-4">
              <span class="font-bold text-white">استوری {{ activeStory }}</span>
              <UButton variant="ghost" color="secondary" class="hover:bg-transparent">
                <IconsXmark size="sm" icon-color="text-white" @click="closeStory" />
              </UButton>
            </div>
            <video autoplay playsinline class="w-full max-h-[70vh]">
              <source :src="STORY_VIDEO" type="video/mp4" />
            </video>

            <a :href="linkStorySelected"
              class="bg-white/40 rounded-2xl backdrop-blur-sm absolute bottom-0 left-0 p-3 m-3 text-white">مشاهده و رزرو
              هتل</a>
          </div>
        </template>
      </UModal>

      <div class="grid grid-cols-12 items-start gap-4 mb-6">
        <aside
          class="section-sidebar-filter p-3 hidden lg:block col-span-3 border border-gray-1 rounded-xl bg-white max-h-fit sticky top-20">
          <div class="section-sidebar-filter_header flex flex-col border-b border-gray-1 py-2">
            <div class="section-sidebar-filter-header-row flex justify-between items-center">
              <div class="section-sidebar-filter-header-title flex gap-2">
                <IconsFilter />
                <span class="text-lg font-medium">فیلتر ها</span>
              </div>

              <UButton v-if="selectedFilterChips.length" variant="ghost" color="error" @click="handleResetFilters">
                لغو فیلتر ها
              </UButton>
            </div>

            <div v-if="selectedFilterChips.length"
              class="section-sidebar-filter-header__result__filter w-full gap-2 flex flex-wrap mt-3">
              <UButton v-for="chip in selectedFilterChips" :key="chip.label" variant="ghost" color="info"
                class="border border-gray-200 rounded-2xl" @click="chip.onRemove()">
                <span>{{ chip.label }}</span>
                <IconsXmark size="xs" />
              </UButton>
            </div>
          </div>

          <div class="section-sidebar-filter__body">
            <div class="flex h-full flex-col bg-white">
              <div class="min-h-0 flex-1 overflow-y-auto">
                <UAccordion type="multiple" :items="filterItems" :unmount-on-hide="false" :default-value="openItems"
                  :ui="{
                    trigger: 'text-base',
                    body: 'text-base text-muted',
                  }" class="w-full">
                  <template #trailing="{ open }">
                    <IconsArrowDown :class="[
                      open ? 'rotate-180' : 'rotate-0',
                      'transition-transform duration-200 ms-auto',
                    ]" size="md" icon-color="text-gray-2" />
                  </template>

                  <template #search>
                    <div class="pb-4">
                      <FilterContentSearch v-model="filters.search" filter-type="filters"
                        @update:model-value="runSearch" />
                    </div>
                  </template>

                  <template #price>
                    <div class="pb-4">
                      <FilterContentPriceRange v-model="priceRange" filter-type="filters"
                        @update:model-value="runSearch" />
                    </div>
                  </template>

                  <template #stars>
                    <div class="pb-4">
                      <FilterContentStarRating v-model="filters.starRating" filter-type="filters" @apply="runSearch" />
                    </div>
                  </template>

                  <template #beds>
                    <div class="pb-4">
                      <FilterContentBedCount v-model="filters.bedCount" filter-type="filters" @apply="runSearch" />
                    </div>
                  </template>

                  <template #types>
                    <div class="pb-4">
                      <FilterContentHotelType v-model="filters.types" filter-type="filters" @apply="runSearch" />
                    </div>
                  </template>

                </UAccordion>
              </div>
            </div>
          </div>
        </aside>

        <div
          class="col-span-12 lg:col-span-9 grid content-start items-start gap-4 mb-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-stretch">
          <HotelCardSkeleton v-if="pending" v-for="n in 9" :key="n" />

          <div v-else-if="error" class="text-red-500">
            خطا در دریافت اطلاعات هتل‌ها
          </div>

          <HotelCardLg v-else v-for="(hotel, index) in hotels" :key="(hotel as any).slug ?? (hotel as any).id"
            v-bind="mapHotelCard(hotel)" :priority="index === 0" />
        </div>
      </div>

      <!-- <SectionsLanding /> -->

      <SectionsBannerFooter />

      <SectionsDescriptionContent :title="content.title" :description="content.descrition" />
    </div>

  </NuxtLayout>
</template>
<style scoped></style>