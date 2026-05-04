<template>
  <div class="swiper-banner-container relative w-full overflow-hidden my-2">
    <Swiper
      :modules="modules"
      :pagination="{ clickable: true }"
      :autoplay="{ delay: 5000, disableOnInteraction: false }"
      :loop="true"
      :breakpoints="{
        0: { slidesPerView: 1, spaceBetween: 12 }, // موبایل
        768: { slidesPerView: 2, spaceBetween: 16 }, // تبلت
        1024: { slidesPerView: 3, spaceBetween: 20 }, // دسکتاپ
      }"
      class="h-70 w-full"
    >
      <SwiperSlide v-for="(banner, index) in banners" :key="index">
        <div class="relative w-full h-full">
          <NuxtImg
            :src="banner.image"
            :alt="banner.alt || 'بنر تبلیغاتی'"
            width="360"
            class="w-full h-full object-contain mx-2"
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
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination, Autoplay } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";

// تعریف interface برای props بنرها
interface Banner {
  image: string;
  alt?: string;
  title?: string;
  description?: string;
}

// تعریف props برای کامپوننت
const props = defineProps<{
  banners: Banner[];
}>();

// ماژول‌های مورد استفاده برای Swiper
// در Vue 3/Nuxt 4 باید ماژول‌ها رو به Swiper Component پاس بدیم
const modules: SwiperOptions["modules"] = [Pagination, Autoplay];
</script>

<style scoped>
/* استایل برای نقطه‌های Pagination */
/* این استایل‌ها Swiper/css/pagination رو overwrite می‌کنند */
.swiper-banner-container :deep(.swiper-pagination-bullet) {
  background: rgba(255, 255, 255, 0.7); /* رنگ نقطه‌های غیرفعال */
  opacity: 1;
  width: 10px;
  height: 10px;
  margin: 0 5px;
  transition: all 0.3s ease;
}

.swiper-banner-container :deep(.swiper-pagination-bullet-active) {
  background: #3b82f6; /* رنگ نقطه‌های فعال (می‌تونی از رنگ Nuxt UI استفاده کنی) */
  width: 12px;
  height: 12px;
}

/* پوزیشن نقطه‌ها */
.swiper-banner-container :deep(.swiper-pagination-bullets) {
  bottom: 10px !important; /* فاصله‌گذاری از پایین */
}
</style>
