<template>
  <section class="section-blog flex flex-col gap-1 mb-4">
    <div class="section-blog__body">
      <SwiperBaseSlider
        :items="listvilla"
        :loop="true"
        :pagination="{ clickable: true }"
        :autoplay="{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }"
        :breakpoints="{
          0: { slidesPerView: 1, spaceBetween: 12 },
          768: { slidesPerView: 2, spaceBetween: 12 },
        }"
      >
        <template #default="{ item }">
          <CardsBlogCard
            :title="item.title"
            :src="item.src"
            :link="item.link"
            :description="item.description"
            class="my-3"
          />
        </template>
      </SwiperBaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
let listvilla = [
  {
    link: "/villa",
    title: "ویلا دو خوابه استخر دار",
    src: "/images/hotels/hotel1.webp",
    address: "مشهد",
    price: "1,200,000",
    descriptionAdd: "2 نفر پایه + 26 نفر اضافه",
    roomCount: "2 اتاق",
    rate: 4.8,
    reviews: 92,
    stars: 1,
  },
  {
    link: "/villa",
    title: "ویلا سه خوابه استخر دار",
    src: "/images/hotels/hotel1.webp",
    address: "مشهد",
    price: "1,200,000",
    descriptionAdd: "2 نفر پایه + 3 نفر اضافه",
    roomCount: "2 اتاق",
    rate: 4.8,
    reviews: 92,
    stars: 1,
  },
  {
    link: "/villa",
    title: "ویلا دو خوابه استخر دار",
    src: "/images/hotels/hotel1.webp",
    address: "مشهد",
    price: "1,200,000",
    descriptionAdd: "2 نفر پایه + 5 نفر اضافه",
    roomCount: "3 اتاق",
    rate: 4.8,
    reviews: 20,
    stars: 1,
  },
  {
    link: "/villa",
    title: "ویلا دو خوابه استخر دار",
    src: "/images/hotels/hotel1.webp",
    address: "مشهد",
    price: "1,200,000",
    descriptionAdd: "2 نفر پایه + 26 نفر اضافه",
    roomCount: "2 اتاق",
    rate: 4.8,
    reviews: 50,
    stars: 1,
  },
];
</script>


<style scoped>
@media (min-width: 768px) {
  :deep(.swiper-pagination) {
    display: none !important;
  }
}
</style>
