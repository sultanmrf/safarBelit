<template>
  <section class="inline-flex flex-col gap-1 mb-4">
    <div class="section-header flex">
      <div class="section-title flex flex-col">
        <h2>هتل های شکار</h2>
        <p class="text-sm">قیمت منصفانه نسبت به کیفیت و امکانات</p>
      </div>

      <UButton variant="soft" class="ms-auto"> مشاهده همه </UButton>
    </div>

    <div class="section-body inline-flex gap-4">
      <HotelCard
        v-for="(hotel, index) in listHotels"
        :key="index"
        :title="hotel.title"
        :src="hotel.src"
        :link="hotel.link"
        :address="hotel.address"
        :price="hotel.price"
        :rate="hotel.rate"
        :reviews="hotel.reviews"
        :stars="hotel.stars"
        class="my-3"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import HotelCard from "../cards/HotelCard.vue";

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
];
</script>
