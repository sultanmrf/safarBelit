<template>
  <section class="section-category-price inline-flex flex-col gap-1 mb-6">
    <h2 class="section-category-price__title my-3">انتخاب براساس قیمت</h2>
    <div class="section-category-price__body inline-flex gap-4">
      <PriceCategoryCard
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
import PriceCategoryCard from "../cards/PriceCategoryCard.vue";

let listCities = [
  {
    link: "/search?q=LessThanOneMillion",
    title: "کمتر از یک میلیون",
    src: "/images/cities/mashhad.jpg",
  },
  {
    link: "/search?q=LessThanTweMillion",
    title: "کمتر از دو میلیون",
    src: "/images/cities/tehran.jpg",
  },
  {
    link: "/search?q=LessThanThreeMillion",
    title: "کمتر از سه میلیون",
    src: "/images/cities/kish.jpg",
  },
  {
    link: "/search?q=LessThanFourMillion",
    title: "کمتر از چهار میلیون",
    src: "/images/cities/shiraz.jpg",
  },
];
</script>
