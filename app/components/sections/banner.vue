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
    class="mb-8 lg:hidden"
  >
    <template #default="{ item }">
      <NuxtImg
        :src="item.image"
        :alt="item.alt || 'بنر تبلیغاتی'"
        height="170"
        loading="eager"
        class="w-full h-full max-h-100 object-cover rounded-3xl"
      />
    </template>
  </SwiperBaseSlider>

  <section
    class="section-banner w-full hidden lg:flex mx-auto flex-col gap-3 mb-8"
    dir="rtl"
  >
    <div
      class="section-banner__top-row grid grid-cols-1 lg:grid-cols-[1fr_0.25fr] gap-3"
    >
      <div
        class="section-banner__main relative rounded-2xl overflow-hidden min-h-[320px]"
      >
        <NuxtImg
          src="/images/banners/banner-main1.webp"
          alt="بنر اصلی"
          class="section-banner__main-image absolute inset-0 w-full h-full object-cover"
        />
      </div>

      <div
        class="section-banner__secondary relative rounded-2xl overflow-hidden min-h-[200px]"
      >
        <NuxtImg
          src="/images/banners/banner-main2.webp"
          alt="بنر فرعی"
          class="section-banner__secondary-image absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>

    <div
      class="section-banner__bottom relative rounded-2xl overflow-hidden min-h-[200px]"
    >
      <NuxtImg
        src="/images/banners/banner-main3.webp"
        alt="بنر پایین"
        class="section-banner__bottom-image absolute inset-0 w-full h-full object-cover"
      />
    </div>
  </section>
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
