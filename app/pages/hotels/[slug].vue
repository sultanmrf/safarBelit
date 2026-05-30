<script setup lang="ts">
import HotelCardLg from "~/components/cards/HotelCardLg.vue";
import type { BreadcrumbItem } from "@nuxt/ui";
import BookingSummaryCard from "~/components/cards/BookingSummaryCard.vue";

const items: BreadcrumbItem[] = [
  {
    label: "رزرو هتل",
    to: "/hotels",
  },
  {
    label: "هتل های مشهد",
    to: "/hotels/mashhad",
  },
];

const hotels = [
  {
    image: "/images/hotels/hotel1.webp",
    title: "هتل الماس ۲ مشهد",
    location: "مشهد، خیابان امام رضا، امام رضا ۸",
    rating: 4.8,
    reviewsCount: 92,
    features: ["ترانسفر استقبال رایگان", "اقامت با صبحانه"],
    discount: 24,
    oldPrice: 1498000,
    price: 1200000,
    stars: 5,
    capacity: "۱ شب، ۲ نفر",
  },
  {
    image: "/images/hotels/hotel1.webp",
    title: "هتل الماس ۲ مشهد",
    location: "مشهد، خیابان امام رضا، امام رضا ۸",
    rating: 4.8,
    reviewsCount: 92,
    features: ["ترانسفر استقبال رایگان", "اقامت با صبحانه"],
    discount: 24,
    oldPrice: 1498000,
    price: 1200000,
    stars: 5,
    capacity: "۱ شب، ۲ نفر",
  },
  {
    image: "/images/hotels/hotel1.webp",
    title: "هتل الماس ۲ مشهد",
    location: "مشهد، خیابان امام رضا، امام رضا ۸",
    rating: 4.8,
    reviewsCount: 92,
    features: ["ترانسفر استقبال رایگان", "اقامت با صبحانه"],
    discount: 24,
    oldPrice: 1498000,
    price: 1200000,
    stars: 5,
    capacity: "۱ شب، ۲ نفر",
  },
];

const content = {
  title: "اجاره ویلا، آنلاین و مطمئن در سفربلیط",
  descrition:
    "سفر همیشه با خودش یک «حال خوش» داره، با لبریز از انرژی هستی و دل به جاده می‌زنی یا سفر می‌کنی تا این «حال خوش» را در جایی دورتر و زیر آسمانی آبی‌تر پیدا کنی. اگر اینجایی، یعنی به دنبال همین «حال خوش سفر» آمده‌ای! اینجا دستت برای اجاره ویلا در هر جای ایران، از شمال تا جنوب، از شرق تا غرب ایران زیبا و با هر امکاناتی باز است؛ به فکر اجاره ویلا در شمال برای خوشگذرانی لب دریا هستی؟ یک کلبه جنگلی دنج یا ویلا استخردار برای سفر با دوستان می‌خواهی؟…",
};

const { filters, applyFilters, resetFilters } = useFilters();

const priceRange = computed<[number, number]>({
  get: () => [filters.price_min ?? 30000, filters.price_max ?? 5000000],
  set: ([min, max]) => {
    filters.price_min = min;
    filters.price_max = max;
  },
});

const filterItems = [
  {
    label: "ستاره هتل",
    slot: "stars",
  },
  {
    label: "جستجوی نام هتل",
    slot: "search",
  },
  {
    label: "بازه قیمتی",
    slot: "price",
  },
];

const openItems = filterItems.map((_, index) => String(index));

const selectedFilterChips = computed(() => {
  const chips: Array<{ label: string; onRemove: () => void }> = [];

  if (filters.starRating?.length) {
    filters.starRating.forEach((star: number) => {
      chips.push({
        label: `${star} ستاره`,
        onRemove: () => {
          filters.starRating = filters.starRating.filter((item: number) => item !== star);
        },
      });
    });
  }

  if (filters.search) {
    chips.push({
      label: `نام: ${filters.search}`,
      onRemove: () => {
        filters.search = "";
      },
    });
  }

  const hasCustomPrice =
    filters.price_min !== 30000 || filters.price_max !== 5000000;

  if (hasCustomPrice) {
    chips.push({
      label: `${filters.price_min?.toLocaleString("fa-IR")} تا ${filters.price_max?.toLocaleString("fa-IR")} تومان`,
      onRemove: () => {
        filters.price_min = 30000;
        filters.price_max = 5000000;
      },
    });
  }

  return chips;
});

const handleResetFilters = async () => {
  resetFilters();
  await applyFilters();
};
</script>

<template>
  <BookingSummaryCard class="mb-6" />

  <UBreadcrumb :items="items" class="mb-6">
    <template #separator>
      <span class="mx-1 text-muted">/</span>
    </template>
  </UBreadcrumb>

  <SectionsBanner />

  <FilterWrapper class="lg:hidden" />

  <div class="grid grid-cols-12 gap-4 mb-6">
    <aside
      class="section-sidebar-filter p-2 hidden lg:block col-span-2 border border-gray-1 rounded-xl bg-white"
    >
      <div
        class="section-sidebar-filter_header flex flex-col border-b border-gray-1 py-2"
      >
        <div class="section-sidebar-filter-header_title flex justify-between items-center">
          <p>فیلتر های هتل</p>

          <UButton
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
                  />
                </div>
              </template>

              <template #stars>
                <div class="pb-4">
                  <FilterContentStarRating
                    v-model="filters.starRating"
                    filter-type="filters"
                  />
                </div>
              </template>

              <template #price>
                <div class="pb-4">
                  <FilterContentPriceRange
                    v-model="priceRange"
                    filter-type="filters"
                  />
                </div>
              </template>
            </UAccordion>
          </div>
        </div>
      </div>
    </aside>

    <div
      class="col-span-12 lg:col-span-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8"
    >
      <HotelCardLg
        v-for="hotel in hotels"
        :key="hotel.title"
        v-bind="hotel"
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
</template>
