<template>
  <section class="section-shikar-hotels flex flex-col gap-1 mb-8">
    <div
      class="section-shikar-hotels__header flex justify-between items-center mb-2"
    >
      <div class="section-shikar-hotels__title flex flex-col">
        <div class="flex flex-2 items-center">
          <h2>هتل های شکار</h2>
          <NuxtImg
            src="images/icons/shekar.webp"
            class="object-contain w-[20px] h-[20px]"
          />
        </div>
        <p class="text-sm sm:text-md mt-1 mt-1">
          قیمت منصفانه نسبت به کیفیت و امکانات
        </p>
      </div>

      <UButton
        to="/hotels"
        label="مشاهده همه"
        color="neutral"
        variant="outline"
      />
    </div>

    <div class="section-shikar-hotels__body">
      <SwiperBaseSlider
        :items="listHotels"
        :classSwiperSlide="['!w-auto']"
        :breakpoints="{
          0: { slidesPerView: 'auto', spaceBetween: 12 },
        }"
      >
        <template #default="{ item }">
          <CardsHotelCard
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
      </SwiperBaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
let listHotels = [
  {
    link: "/search?q=LessThanOneMillion",
    title: "هتل الماس 2 مشهد",
    src: "/images/hotels/hotel1.webp",
    address: "خیابان امام رضا 8",
    price: "1,550,000",
    rate: 5,
    reviews: 40,
    stars: 5,
  },
  {
    link: "/search?q=LessThanOneMillion",
    title: "هتل الماس 2 مشهد",
    src: "/images/hotels/hotel2.webp",
    address: "خیابان امام رضا 10",
    price: "1,800,000",
    rate: 4.8,
    reviews: 50,
    stars: 3,
  },
  {
    link: "/search?q=LessThanOneMillion",
    title: "هتل الماس 2 مشهد",
    src: "/images/hotels/hotel4.webp",
    address: "خیابان امام رضا 10",
    price: "1,900,000",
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
    rate: 4.2,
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
    reviews: 60,
    stars: 3,
  },
];
</script>
