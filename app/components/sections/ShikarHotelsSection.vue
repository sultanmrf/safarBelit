<template>
  <section class="flex flex-col gap-1 mb-4">
    <div class="section-header flex">
      <div class="section-title flex items-center">
        <h2>هتل های شکار</h2>
        <NuxtImg
          src="images/icons/shekar.webp"
          class="object-contain w-[20px] h-[20px]"
        />
      </div>
      <p class="text-sm">قیمت منصفانه نسبت به کیفیت و امکانات</p>

      <UButton variant="soft" class="ms-auto"> مشاهده همه </UButton>
    </div>

    <div class="section-body">
      <BaseSlider
        :items="listHotels"
        :classSwiperSlide="['!w-auto']"
        :breakpoints="{
          0: { slidesPerView: 'auto', spaceBetween: 12 },
        }"
      >
        <template #default="{ item }">
          <HotelCard
            :title="item.title"
            :src="item.src"
            :link="item.link"
            :address="item.address"
            :price="item.price"
            :rate="item.rate"
            :reviews="item.reviews"
            :stars="item.stars"
            class="my-3"
          />
        </template>
      </BaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
import HotelCard from "../cards/HotelCard.vue";
import BaseSlider from "../swiper/BaseSlider.vue";

let listHotels = [
  {
    link: "/search?q=LessThanOneMillion",
    title: "هتل الماس 2 مشهد",
    src: "/images/hotels/hotel1.webp",
    address: "خیابان امام رضا 8",
    price: "1,200,000",
    rate: 4.8,
    reviews: 92,
    stars: 5,
  },
  {
    link: "/search?q=LessThanOneMillion",
    title: "هتل الماس 2 مشهد",
    src: "/images/hotels/hotel2.webp",
    address: "خیابان امام رضا 10",
    price: "1,500,000",
    rate: 4.8,
    reviews: 50,
    stars: 3,
  },
    {
    link: "/search?q=LessThanOneMillion",
    title: "هتل الماس 2 مشهد",
    src: "/images/hotels/hotel4.webp",
    address: "خیابان امام رضا 10",
    price: "1,500,000",
    rate: 4.8,
    reviews: 50,
    stars: 3,
  },
    {
    link: "/search?q=LessThanOneMillion",
    title: "هتل الماس 2 مشهد",
    src: "/images/hotels/hotel3.webp",
    address: "خیابان امام رضا 10",
    price: "1,500,000",
    rate: 4.8,
    reviews: 50,
    stars: 3,
  },
      {
    link: "/search?q=LessThanOneMillion",
    title: "هتل الماس 2 مشهد",
    src: "/images/hotels/hotel2.webp",
    address: "خیابان امام رضا 10",
    price: "1,500,000",
    rate: 4.8,
    reviews: 40,
    stars: 3,
  },
];
</script>
