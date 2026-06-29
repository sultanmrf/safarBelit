<template>
  <section class="section-popular-hotels flex-col gap-1 mb-8">
    <h2 class="section-popular-hotels__title mt-3 mb-6 text-lg lg:text-xl">
      رزرو هتل در محبوب‌ترین شهرها
    </h2>

    <div class="section-popular-hotels__body">
      <BaseSlider
        :items="cities"
        :classSwiperSlide="['!w-auto']"
        :breakpoints="{
          0: { slidesPerView: 'auto', spaceBetween: 12 },
        }"
      >
        <template #default="{ item }">
          <CityCard
            :title="item.title"
            :src="item.thumbnail"
            :link="item.link"
          />
        </template>
      </BaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
import CityCard from "../cards/CityCard.vue";
import BaseSlider from "../swiper/BaseSlider.vue";
let { cities, fetchHomeData } = useHome();

fetchHomeData();
</script>
