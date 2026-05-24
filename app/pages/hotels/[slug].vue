<template>
  <BookingSummaryCard class="mb-6"/>

  <UBreadcrumb :items="items" class="mb-6">
    <template #separator>
      <span class="mx-1 text-muted">/</span>
    </template>
  </UBreadcrumb>

  <SectionsBanner />


  <FilterWrapper/>
  
  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
    <HotelCardLg v-for="hotel in hotels" :key="hotel.title" v-bind="hotel" />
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

<script setup lang="ts">
import HotelCardLg from "~/components/cards/HotelCardLg.vue";
import type { BreadcrumbItem } from "@nuxt/ui";
import BookingSummaryCard from "~/components/cards/BookingSummaryCard.vue";
import FilterWrapper from "~/components/filter/FilterWrapper.vue";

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

let content = {
  title: "اجاره ویلا، آنلاین و مطمئن در سفربلیط",
  descrition:
    "سفر همیشه با خودش یک «حال خوش» داره، با لبریز از انرژی هستی و دل به جاده می‌زنی یا سفر می‌کنی تا این «حال خوش» را در جایی دورتر و زیر آسمانی آبی‌تر پیدا کنی. اگر اینجایی، یعنی به دنبال همین «حال خوش سفر» آمده‌ای! اینجا دستت برای اجاره ویلا در هر جای ایران، از شمال تا جنوب، از شرق تا غرب ایران زیبا و با هر امکاناتی باز است؛ به فکر اجاره ویلا در شمال برای خوشگذرانی لب دریا هستی؟ یک کلبه جنگلی دنج یا ویلا استخردار برای سفر با دوستان می‌خواهی؟…",
};
</script>
