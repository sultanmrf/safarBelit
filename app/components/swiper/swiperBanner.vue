<template>
  <div class="swiper-banner-container relative w-full overflow-hidden">
    <ClientOnly>
      <Swiper
        :modules="modules"
        :pagination="{ clickable: true }"
        :loop="true"
        :autoplay="{ delay: 3000, disableOnInteraction: false }"
        :breakpoints="{
          0: { slidesPerView: 1, spaceBetween: 12 },
          768: { slidesPerView: 2, spaceBetween: 16 },
          1024: { slidesPerView: 3, spaceBetween: 20 },
        }"
        class="h-[9.375rem] lg:h-[15rem] w-full"
      >
        <SwiperSlide v-for="(banner, index) in banners" :key="index">
          <div class="relative w-full h-full">
            <NuxtImg
              :src="banner.image"
              :alt="banner.alt || 'بنر تبلیغاتی'"
              height="170"
              class="w-full h-full object-cover rounded-xl"
            />
            <!-- <div
            v-if="banner.title || banner.description"
            class="absolute bottom-0 bg-black bg-opacity-40 flex items-center justify-center p-4 text-center text-white"
          >
            <div>
              <h2 v-if="banner.title" class="text-3xl font-bold mb-2">
                {{ banner.title }}
              </h2>
              <p v-if="banner.description" class="text-lg">
                {{ banner.description }}
              </p>
            </div>
          </div> -->
          </div>
        </SwiperSlide>
      </Swiper>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay, Pagination } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";

interface Banner {
  image: string;
  alt?: string;
  title?: string;
  description?: string;
}

const props = defineProps<{
  banners: Banner[];
}>();

const modules: SwiperOptions["modules"] = [Pagination , Autoplay];
</script>

<style scoped>
.swiper-banner-container :deep(.swiper-pagination-bullet) {
  background: rgba(255, 255, 255, 0.8);
  width: 10px;
  height: 10px;
  margin: 0 5px;
  transition: all 0.3s ease;
}

.swiper-banner-container :deep(.swiper-pagination-bullet-active) {
  background: #fff;
  width: 12px;
  height: 12px;
}

.swiper-banner-container :deep(.swiper-pagination-bullets) {
  bottom: 2px !important;
}
</style>
