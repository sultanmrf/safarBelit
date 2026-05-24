<template>
  <div class="base-slider relative overflow-hidden">
    <div class="absolute bottom-5 left-2 z-2" v-if="props.autoplay && timer">
      <div class="relative w-10 h-10 flex items-center justify-center"
      >
        <div
          class="absolute inset-0 bg-white rounded-full shadow"
        ></div>

        <svg
          class="absolute -rotate-90 w-10 h-10"
          viewBox="0 0 36 36"
        >
          <circle
            cx="18" cy="18" r="16"
            stroke="black"
            stroke-width="2"
            fill="transparent"
            stroke-dasharray="100"
            :stroke-dashoffset="progressStroke"
            stroke-linecap="round"
          />
        </svg>

        <span class="text-black font-bold text-base z-10">
          {{ countdown }}
        </span>
      </div>
    </div>

    <ClientOnly>
      <Swiper
        :modules="modules"
        :slides-per-view="slidesPerView"
        :space-between="spaceBetween"
        :loop="loop"
        :pagination="pagination"
        :autoplay="autoplay"
        :breakpoints="breakpoints"
        @autoplayTimeLeft="onAutoplayTimeLeft"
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
import { ref } from "vue";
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
  timer: false;
};

const props = withDefaults(defineProps<SliderProps<any>>(), {
  slidesPerView: "auto",
  spaceBetween: 12,
  autoplay: false,
  loop: false,
  timer: false
});

const modules: SwiperOptions["modules"] = [Pagination, Autoplay, Navigation];

const countdown = ref(0);
const progressStroke = ref(100); 

function onAutoplayTimeLeft(swiper: any, time: number, progress: number) {
  countdown.value = Math.ceil(time / 1000);
  progressStroke.value = progress * 100; 
}
</script>

<style scoped>
.base-slider :deep(.swiper-pagination-bullet) {
  background: #ffffff;
  opacity: 1;
}
.base-slider :deep(.swiper-pagination-bullet-active) {
  background: var(--text-color);
}
</style>
