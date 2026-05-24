<template>
  <section class="section-pupular-tours flex-col gap-1 mb-8">
    <h2 class="section-pupular-tours__title my-3">
      رزرو تور در محبوب‌ترین شهرها
    </h2>

    <div class="section-pupular-tours__body">
      <SwiperBaseSlider
        :items="listCities"
        :classSwiperSlide="['!w-auto']"
        :breakpoints="{
          0: { slidesPerView: 'auto', spaceBetween: 12 },
        }"
      >
        <template #default="{ item }">
          <CardsTourCard
            :title="item.title"
            :src="item.src"
            :link="item.link"
          />
        </template>
      </SwiperBaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
const listCities = [
  {
    title: "جزیره هرمز",
    link: "/tours/hormoz",
    src: "/images/tours/hormoz.jpg",
  },
  { title: "جزیره قشم", link: "/tours/geshm", src: "/images/tours/geshm.jpg" },
  { title: "شمال", link: "/tours/shomal", src: "/images/tours/shomal.jpg" },
  { title: "اصفهان", link: "/tours/isfahan", src: "/images/tours/isfahan.jpg" },
  { title: "اصفهان", link: "/tours/isfahan", src: "/images/tours/isfahan.jpg" },
  { title: "اصفهان", link: "/tours/isfahan", src: "/images/tours/isfahan.jpg" },
  { title: "اصفهان", link: "/tours/isfahan", src: "/images/tours/isfahan.jpg" },
  { title: "اصفهان", link: "/tours/isfahan", src: "/images/tours/isfahan.jpg" },
];
</script>
