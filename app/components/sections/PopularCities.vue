<template>
  <section class="mb-8 flex-col gap-1">
    <h2 class="mt-3 mb-6 text-lg lg:text-xl">رزرو هتل در محبوب‌ترین شهرها</h2>

    <div v-if="loading && !cities.length"
      class="flex gap-3 overflow-hidden min-[900px]:gap-[38.5px]"
      role="status" aria-label="در حال بارگذاری شهرها">
      <CityCardSkeleton v-for="index in 6" :key="index" />
    </div>
    <p v-else-if="failed" role="alert" class="text-sm text-muted">دریافت شهرها ناموفق بود.</p>
    <p v-else-if="!cities.length" class="text-sm text-muted">شهری برای نمایش وجود ندارد.</p>
    <div v-else class="section-popular-hotels__body">
      <BaseSlider :timer="false" :items="cities" :classSwiperSlide="['!w-auto']" :spaceBetween="12"
        :breakpoints="{ 900: { slidesPerView: 'auto', spaceBetween: 38.5 } }">
        <template #default="{ item }">
          <CardsCityCard :title="item.title" :src="item.thumbnail" :link="item.link" />
        </template>
      </BaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { CityCard as CityCardType } from "~~/types/cities";
import CityCardSkeleton from "../skeleton/CityCardSkeleton.vue";
import BaseSlider from "../swiper/BaseSlider.vue";

defineProps<{ cities: CityCardType[]; loading: boolean; failed: boolean }>();
</script>
