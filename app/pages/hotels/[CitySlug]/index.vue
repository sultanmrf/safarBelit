<script setup lang="ts">
import { computed, onMounted } from "vue";
import type { BreadcrumbItem } from "@nuxt/ui";

import HotelCardLg from "~/components/cards/HotelCardLg.vue";
import BookingSummaryCard from "~/components/cards/BookingSummaryCard.vue";
import type { Hotel } from "~~/types/hotel";
import type { HotelFilters } from "~~/types/filter";
import HotelCardSkeleton from "~/components/skeleton/HotelCardSkeleton.vue";

const items: BreadcrumbItem[] = [
  { label: "رزرو هتل", to: "/hotels" },
  { label: "هتل های مشهد", to: "/hotels/mashhad" },
];

const content = {
  title: "اجاره ویلا، آنلاین و مطمئن در سفربلیط",
  descrition:
    "سفر همیشه با خودش یک «حال خوش» داره، با لبریز از انرژی هستی و دل به جاده می‌زنی یا سفر می‌کنی تا این «حال خوش» را در جایی دورتر و زیر آسمانی آبی‌تر پیدا کنی. اگر اینجایی، یعنی به دنبال همین «حال خوش سفر» آمده‌ای! اینجا دستت برای اجاره ویلا در هر جای ایران، از شمال تا جنوب، از شرق تا غرب ایران زیبا و با هر امکاناتی باز است؛ به فکر اجاره ویلا در شمال برای خوشگذرانی لب دریا هستی؟ یک کلبه جنگلی دنج یا ویلا استخردار برای سفر با دوستان می‌خواهی؟…",
};

const { filters, applyFilters, resetFilters, priceRange } = useFilters();
const { hotels, pending, error, fetchHotels } = useHotels();

const filterItems = [
  { label: "جستجوی نام هتل", slot: "search" },
  { label: "ستاره هتل", slot: "stars" },
  { label: "نوع هتل", slot: "types" },
  { label: "بازه قیمتی", slot: "price" },
];

const openItems = filterItems.map((_, index) => String(index));

const toHotelFilters = (): HotelFilters => ({
  search: filters.search || undefined,
  starRating: filters.starRating?.length ? filters.starRating : undefined,
  types: filters.types?.length ? filters.types : undefined,
  price_min: filters.price_min ?? undefined,
  price_max: filters.price_max ?? undefined,
});

const runSearch = async () => {
  await applyFilters();
  await fetchHotels(toHotelFilters());
};

onMounted(async () => {
  await fetchHotels(toHotelFilters());
});

const hotelTypeLabels: Record<string, string> = {
  apartment: "هتل آپارتمان",
  suite: "سوئیت آپارتمان",
  villa: "ویلا باغ",
};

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
    filters.price_min !== 30000 || filters.price_max !== 5000000;

  if (hasCustomPrice) {
    chips.push({
      label: `${filters.price_min?.toLocaleString(
        "fa-IR",
      )} تا ${filters.price_max?.toLocaleString("fa-IR")} تومان`,
      onRemove: async () => {
        filters.price_min = 30000;
        filters.price_max = 5000000;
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
  slug: hotel.slug ?? hotel.slug,
  thumbnail: hotel.thumbnail ?? hotel.thumbnail,
  stars: hotel.stars,
  rating: hotel.rating,
  reviewCount: hotel.reviewCount ?? hotel.reviewCount ?? 0,
  address: hotel.address,
  amenities: hotel.amenities ?? hotel.amenities ?? [],
  price: hotel.price,
  discountPrice: hotel.discountPrice ?? hotel.discountPrice,
});

const route = useRoute();
const citySlug = computed(() => route.params.CitySlug as string);

const cityData: Record<string, { name: string; province?: string }> = {
  mashhad: { name: "مشهد", province: "خراسان رضوی" },
  tehran: { name: "تهران", province: "تهران" },
  isfahan: { name: "اصفهان", province: "اصفهان" },
  shiraz: { name: "شیراز", province: "فارس" },
  tabriz: { name: "تبریز", province: "آذربایجان شرقی" },
  kish: { name: "کیش", province: "هرمزگان" },
  qeshm: { name: "قشم", province: "هرمزگان" },
  yazd: { name: "یزد", province: "یزد" },
  rasht: { name: "رشت", province: "گیلان" },
  kermanshah: { name: "کرمانشاه", province: "کرمانشاه" },
};

const currentCity = computed(() => {
  return cityData[citySlug.value] || { name: citySlug.value };
});

useSeoMeta({
  title: `رزرو هتل ${currentCity.value.name} | بهترین هتل‌های ${currentCity.value.name}`,
  description: `رزرو آنلاین هتل در ${currentCity.value.name} با بهترین قیمت و تخفیف ویژه. مقایسه امکانات، قیمت و موقعیت هتل‌های ${currentCity.value.name}. انتخاب و رزرو آسان هتل ${currentCity.value.name} در سفربلیط`,
  ogTitle: `رزرو هتل ${currentCity.value.name} | سفربلیط`,
  ogDescription: `بهترین هتل‌های ${currentCity.value.name} با قیمت مناسب و امکانات کامل. رزرو آنلاین و آسان`,
  ogImage: `https://safarbelit.ir/images/cities/${citySlug.value}-hotels.jpg`,
  ogUrl: `https://safarbelit.ir/hotels/${citySlug.value}`,
  ogType: "website",
  ogSiteName: "سفربلیط",
  ogLocale: "fa_IR",
  twitterCard: "summary_large_image",
  twitterTitle: `رزرو هتل ${currentCity.value.name} | سفربلیط`,
  twitterDescription: `بهترین هتل‌های ${currentCity.value.name} با قیمت مناسب و امکانات کامل`,
  twitterImage: `https://safarbelit.ir/images/cities/${citySlug.value}-hotels.jpg`,
  robots: "index, follow",
});

useHead({
  link: [
    {
      rel: "canonical",
      href: `https://safarbelit.ir/hotels/${citySlug.value}`,
    },
  ],
  meta: [
    {
      name: "keywords",
      content: `رزرو هتل ${currentCity.value.name}, هتل ${currentCity.value.name}, قیمت هتل ${currentCity.value.name}, هتل ارزان ${currentCity.value.name}, تخفیف هتل ${currentCity.value.name}, بهترین هتل ${currentCity.value.name}, رزرو آنلاین هتل ${currentCity.value.name}`,
    },
    {
      property: "geo.region",
      content: "IR",
    },
    {
      property: "geo.placename",
      content: currentCity.value.name,
    },
  ],
});
</script>

<template>
  <div class="p-4">
    <BookingSummaryCard class="mb-6" />

    <UBreadcrumb :items="items" class="mb-6">
      <template #separator>
        <span class="mx-1 text-muted">/</span>
      </template>
    </UBreadcrumb>

    <SectionsBanner />

    <FilterWrapper />

    <div class="grid grid-cols-12 gap-4 mb-6">
      <aside
        class="section-sidebar-filter p-2 hidden lg:block col-span-3 border border-gray-1 rounded-xl bg-white max-h-fit sticky top-18"
      >
        <div
          class="section-sidebar-filter_header flex flex-col border-b border-gray-1 py-2"
        >
          <div
            class="section-sidebar-filter-header_title flex justify-between items-center"
          >
            <p>فیلتر های هتل</p>

            <UButton
              v-if="selectedFilterChips.length"
              variant="ghost"
              color="error"
              @click="handleResetFilters"
            >
              لغو فیلتر ها
            </UButton>
          </div>

          <div
            v-if="selectedFilterChips.length"
            class="section-sidebar-filter-header__result__filter w-full gap-2 flex flex-wrap mt-3"
          >
            <UButton
              v-for="chip in selectedFilterChips"
              :key="chip.label"
              variant="ghost"
              color="info"
              class="border border-gray-200 rounded-2xl"
              @click="chip.onRemove()"
            >
              <span>{{ chip.label }}</span>
              <IconsXmark size="xs" />
            </UButton>
          </div>
        </div>

        <div class="section-sidebar-filter__body">
          <div class="flex h-full flex-col bg-white">
            <div class="min-h-0 flex-1 overflow-y-auto">
              <UAccordion
                type="multiple"
                :items="filterItems"
                :unmount-on-hide="false"
                :default-value="openItems"
                :ui="{
                  trigger: 'text-base',
                  body: 'text-base text-muted',
                }"
                class="w-full"
              >
                <template #trailing="{ open }">
                  <IconsArrowDown
                    :class="[
                      open ? 'rotate-180' : 'rotate-0',
                      'transition-transform duration-200 ms-auto',
                    ]"
                    size="md"
                    icon-color="text-gray-2"
                  />
                </template>

                <template #search>
                  <div class="pb-4">
                    <FilterContentSearch
                      v-model="filters.search"
                      filter-type="filters"
                      @update:model-value="runSearch"
                    />
                  </div>
                </template>

                <template #stars>
                  <div class="pb-4">
                    <FilterContentStarRating
                      v-model="filters.starRating"
                      filter-type="filters"
                      @apply="runSearch"
                    />
                  </div>
                </template>

                <template #types>
                  <div class="pb-4">
                    <FilterContentTypeHotel
                      v-model="filters.types"
                      filter-type="filters"
                      @apply="runSearch"
                    />
                  </div>
                </template>

                <template #price>
                  <div class="pb-4">
                    <FilterContentPriceRange
                      v-model="priceRange"
                      filter-type="filters"
                      @update:model-value="runSearch"
                    />
                  </div>
                </template>
              </UAccordion>
            </div>
          </div>
        </div>
      </aside>

      <div
        class="col-span-12 lg:col-span-9 grid gap-4 mb-8 [grid-template-columns:repeat(auto-fill,minmax(18.5rem,1fr))] justify-start"
      >
        <HotelCardSkeleton v-if="pending" v-for="n in 9" :key="n" />

        <div v-else-if="error" class="text-red-500">
          خطا در دریافت اطلاعات هتل‌ها
        </div>

        <HotelCardLg
          v-else
          v-for="hotel in hotels"
          :key="(hotel as any).slug ?? (hotel as any).id"
          v-bind="mapHotelCard(hotel)"
        />
      </div>
    </div>

    <SectionsLanding />

    <section
      class="section-help-banner flex flex-col lg:flex-row w-full gap-4 mb-6"
    >
      <NuxtImg
        src="/images/banners/banner-home2.webp"
        class="object-cover w-full md:w-[50%] h-full rounded-xl flex-1"
      />
    </section>

    <SectionsDescriptionContent
      :title="content.title"
      :description="content.descrition"
    />
  </div>
</template>
