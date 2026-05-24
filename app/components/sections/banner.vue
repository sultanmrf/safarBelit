<template>
  <SwiperBaseSlider
    :items="banners"
    :pagination="{ clickable: true }"
    :autoplay="{
      delay: 2500,
      disableOnInteraction: false,
    }"
    :timer="false"
    :breakpoints="{
      0: { slidesPerView: 1, spaceBetween: 12 },
      768: { slidesPerView: 1, spaceBetween: 12 },
    }"
    class="mb-8"
  >
    <template #default="{ item }">
      <NuxtImg
        :src="item.image"
        :alt="item.alt || 'بنر تبلیغاتی'"
        height="170"
        class="w-full h-full object-cover rounded-3xl"
      />
    </template>
  </SwiperBaseSlider>
</template>

<script setup lang="ts">
let banners = [
  {
    image: "/images/banners/credit1.webp",
    alt: "-",
    title: "ali",
    description: "ali dd d",
  },
  {
    image: "/images/banners/credit1.webp",
    alt: "-",
    title: "ali",
    description: "ali dd d",
  },
  {
    image: "/images/banners/credit1.webp",
    alt: "-",
    title: "ali",
    description: "ali dd d",
  },
  {
    image: "/images/banners/credit1.webp",
    alt: "-",
    title: "ali",
    description: "ali dd d",
  },
];
</script>

<style scoped>
.base-slider :deep(.swiper-pagination-bullet) {
  background: #ffffffa9;
  opacity: 1;
}
.base-slider :deep(.swiper-pagination-bullet-active) {
  background: #fff !important;
}
</style>
