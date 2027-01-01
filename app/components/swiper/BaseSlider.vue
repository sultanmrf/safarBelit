<template>
  <div class="base-slider relative flex w-full min-w-0 flex-col overflow-hidden [&_.swiper-pagination-bullet]:bg-primary [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet-active]:bg-[var(--gray-3-color)]">
    <div class="absolute bottom-5 left-2 z-2" v-if="props.autoplay && timer">
      <div class="relative w-10 h-10 flex items-center justify-center">
        <div class="absolute inset-0 bg-white rounded-full shadow"></div>

        <svg class="absolute -rotate-90 w-10 h-10" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="16"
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

    <div
      v-if="showExternalPagination"
      ref="paginationElement"
      class="swiper-pagination static! order-last flex min-h-6 w-full items-center justify-center"
    />

    <ClientOnly>
      <Swiper
        :modules="modules"
        :slides-per-view="slidesPerView"
        :space-between="spaceBetween"
        :loop="loop"
        :pagination="paginationOptions"
        :autoplay="autoplay"
        :breakpoints="breakpoints"
        :class="['w-full min-w-0', classSwiper]"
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
      <template #fallback>
        <div class="flex gap-3 overflow-x-auto min-[900px]:gap-[38.5px]">
          <div v-for="(item, index) in items" :key="index" class="shrink-0">
            <slot :item="item" :index="index" />
          </div>
        </div>
      </template>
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
  paginationOutside?: boolean;
  autoplay?: SwiperOptions["autoplay"];
  breakpoints?: SwiperOptions["breakpoints"];
  classSwiperSlide?: string[];
  classSwiper?: string[];
  timer: false;
};

const props = withDefaults(defineProps<SliderProps<any>>(), {
  slidesPerView: "auto",
  spaceBetween: 12,
  paginationOutside: true,
  autoplay: false,
  loop: false,
  timer: false,
});


const paginationElement = ref<HTMLElement | null>(null);
const showExternalPagination = computed(() =>
  !!props.pagination && props.paginationOutside &&
  !(typeof props.pagination === "object" && props.pagination.el),
);

const paginationOptions = computed<SwiperOptions["pagination"]>(() => {
  if (!props.pagination) return false;
  if (!showExternalPagination.value) return props.pagination;
  if (!paginationElement.value) return false;

  return {
    ...(typeof props.pagination === "object" ? props.pagination : {}),
    el: paginationElement.value,
  };
});

const modules: SwiperOptions["modules"] = [Pagination, Autoplay, Navigation];

const countdown = ref(0);
const progressStroke = ref(100);

function onAutoplayTimeLeft(swiper: any, time: number, progress: number) {
  countdown.value = Math.ceil(time / 1000);
  progressStroke.value = progress * 100;
}
</script>
