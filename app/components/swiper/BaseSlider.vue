<template>
  <div class="base-slider overflow-hidden">
    <ClientOnly>
      <Swiper
        :modules="modules"
        :slides-per-view="slidesPerView"
        :space-between="spaceBetween"
        :loop="loop"
        :pagination="pagination"
        :autoplay="autoplay"
        :breakpoints="breakpoints"
      >
        <SwiperSlide
          v-for="(item, index) in items"
          :key="index"
          :class="classSwiperSlide"
        >
          <slot :item="item" :index="index" />
        </SwiperSlide>
      </Swiper>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";

type SliderProps<T> = {
  items: T[];

  slidesPerView?: number | "auto";
  spaceBetween?: number;

  loop?: boolean;
  pagination?: SwiperOptions["pagination"];
  autoplay?: SwiperOptions["autoplay"];
  breakpoints?: SwiperOptions["breakpoints"];
  classSwiperSlide?: string[]; 
};

const props = withDefaults(defineProps<SliderProps<any>>(), {
  slidesPerView: "auto",
  spaceBetween: 12,
  loop: false,
});

const modules: SwiperOptions["modules"] = [Pagination, Autoplay, Navigation];
</script>

<style scoped>
.base-slider :deep(.swiper-pagination-bullet) {
  background: #d1d5db;
  opacity: 1;
}
.base-slider :deep(.swiper-pagination-bullet-active) {
  background: #2563eb;
}
</style>
