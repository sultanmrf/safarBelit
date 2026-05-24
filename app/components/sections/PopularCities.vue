<template>
  <section class="section-popular-hotels flex-col gap-1 mb-8">
    <h2 class="section-popular-hotels__title mt-3 mb-6">
      رزرو هتل در محبوب‌ترین شهرها
    </h2>

    <div class="section-popular-hotels__body">
      <BaseSlider
        :items="listCities"
        :classSwiperSlide="['!w-auto']"
        :breakpoints="{
          0: { slidesPerView: 'auto', spaceBetween: 12 },
        }"
      >
        <template #default="{ item }">
          <CityCard :title="item.title" :src="item.src" :link="item.link" />
        </template>
      </BaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
import CityCard from "../cards/CityCard.vue";
import BaseSlider from "../swiper/BaseSlider.vue";

const listCities = [
  { title: "مشهد", link: "/hotels/mashhad", src: "/images/cities/mashhad.jpg" },
  { title: "تهران", link: "/hotels/tehran", src: "/images/cities/tehran.jpg" },
  { title: "کیش", link: "/hotels/kish", src: "/images/cities/kish.jpg" },
  { title: "شیراز", link: "/hotels/shiraz", src: "/images/cities/shiraz.jpg" },
  { title: "شیراز", link: "/hotels/shiraz", src: "/images/cities/shiraz.jpg" },
  { title: "شیراز", link: "/hotels/shiraz", src: "/images/cities/shiraz.jpg" },
  { title: "شیراز", link: "/hotels/shiraz", src: "/images/cities/shiraz.jpg" },
  { title: "شیراز", link: "/hotels/shiraz", src: "/images/cities/shiraz.jpg" },
];
</script>
