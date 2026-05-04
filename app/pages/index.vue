<template>
  <SwiperBanner :banners="banners" class="my-5" />

  <div class="inline-flex flex-col gap-1">
    <h2 class="my-3">رزرو هتل در محبوب‌ترین شهرها</h2>
    <div class="inline-flex gap-2">
      <CityCard title="مشهد" src="images/cities/mashhad.jpg"/>
      <CityCard title="تهران" src="images/cities/tehran.jpg"/>
      <CityCard title="کیش" src="images/cities/kish.jpg"/>
      <CityCard title="شیراز" src="images/cities/shiraz.jpg"/>
    </div>
  </div>
</template>

<script setup>
import CityCard from "~/components/cards/CityCard.vue";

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
