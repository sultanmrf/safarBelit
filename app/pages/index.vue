<template>
  <SwiperBanner :banners="banners" class="my-5" />

  <SelectionBasedOnPriceSection />

  <PopularCitiesSection />

  <ShikarHotelsSection />
</template>

<script setup>
import PopularCitiesSection from "~/components/sections/PopularCitiesSection.vue";
import SelectionBasedOnPriceSection from "~/components/sections/SelectionBasedOnPriceSection.vue";
import ShikarHotelsSection from "~/components/sections/ShikarHotelsSection.vue";

let banners = [
  {
    image: "/images/banners/credit1.webp",
    alt: "-",
    title: "ali",
    description: "ali dd d",
  },
  {
    image: "/images/banners/credit1.webp",
    alt: "-",
    title: "ali",
    description: "ali dd d",
  },
  {
    image: "/images/banners/credit1.webp",
    alt: "-",
    title: "ali",
    description: "ali dd d",
  },
  {
    image: "/images/banners/credit1.webp",
    alt: "-",
    title: "ali",
    description: "ali dd d",
  },
];
</script>
