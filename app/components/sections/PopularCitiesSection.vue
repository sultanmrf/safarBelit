<template>
  <section class="inline-flex flex-col gap-1 mb-4">
    <h2 class="section-title my-3">رزرو هتل در محبوب‌ترین شهرها</h2>
    <div class="section-body inline-flex gap-2">
      <CityCard
        v-for="(city, index) in listCities"
        :key="index"
        :title="city.title"
        :src="city.src"
        :link="city.link"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import CityCard from "../cards/CityCard.vue";

let listCities = [
  {
    title: "مشهد",
    link: "/hotels/mashhad",
    src: "/images/cities/mashhad.jpg",
  },
  {
    title: "تهران",
    link: "/hotels/tehran",
    src: "/images/cities/tehran.jpg",
  },
  {
    title: "کیش",
    link: "/hotels/kish",
    src: "/images/cities/kish.jpg",
  },
  {
    title: "شیراز",
    link: "/hotels/shiraz",
    src: "/images/cities/shiraz.jpg",
  },
];
</script>
