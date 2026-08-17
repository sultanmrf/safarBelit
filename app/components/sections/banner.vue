<template>
  <section class="section-banner-mobile ">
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
        <ULink to="/hotels/">
          <NuxtImg
            :src="item.image"
            :alt="item.alt || 'بنر تبلیغاتی'"
            height="170"
            preload 
            loading="eager"
            fetchpriority="high"
              decoding="async"
            class="w-full h-full max-h-100 object-cover rounded-3xl"
          />
        </ULink>
      </template>
    </SwiperBaseSlider>
  </section>


  <section
    class="section-banner-desktop w-full hidden lg:flex mx-auto flex-col gap-3 mb-8"
    dir="rtl"
  >
    <div class="section-banner__top-row grid grid-cols-1 lg:grid-cols-[1fr_0.25fr]  gap-3">
      <div
        class="section-banner__main relative rounded-2xl overflow-hidden min-h-[320px]"
      >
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
        >
          <template #default="{ item, index }">
            <ULink to="/hotels/">
              <NuxtImg
                :src="item.image"
                :alt="item.alt || 'بنر تبلیغاتی'"
                height="170"
                :fetchpriority="index === 0 ? 'high' : 'auto'"
                loading="eager"
                decoding="async"
                class="w-full h-full max-h-100 object-cover rounded-3xl"
              />
            </ULink>
          </template>
        </SwiperBaseSlider>
      </div>

      <div
        class="section-banner__secondary relative rounded-2xl overflow-hidden min-h-[200px]"
      >
        <video
          ref="videoRef"
          autoplay
          loop
          muted
          playsinline
          preload="none"
          poster="/images/banners/site-main-banner.webp"
          class="section-banner__secondary-image absolute inset-0 w-full h-full object-cover"
        >
             <source src="/images/banners/banner-tablig.webm" type="video/webm">
       </video>
    
      </div>
    </div>

    <div
      class="section-banner__bottom relative rounded-2xl overflow-hidden min-h-[200px]"
    >
      <NuxtLink to="https://www.instagram.com/safarbelit">
        <NuxtImg
          src="/images/banners/site-down-banner.webp"
          alt="بنر پایین"
          loading="lazy"
          decoding="async"
          class="section-banner__bottom-image absolute inset-0 w-full h-full object-cover"
        />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
const videoRef = ref<HTMLVideoElement | null>(null);

useHead({
  link: [
    {
      rel: "preload",
      as: "image",
      href: "/images/banners/site-main-banner.webp",
      fetchpriority: "high",
    },
  ],
});

useIntersectionObserver(
  videoRef,
  ([entry]) => {
    if (entry.isIntersecting) {
      videoRef.value?.play();
    } else {
      videoRef.value?.pause();
    }
  },
  { threshold: 0.15 },
);
let banners = [
  {
    image: "/images/banners/site-main-banner.webp",
    alt: "-",
    title: "ali",
    description: "ali dd d",
  },
  {
    image: "/images/banners/site-main-banner2.webp",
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
