<template>
  <section class="section-shikar-tours flex flex-col gap-1 mb-8">
    <div
      class="section-shikar-tours__header flex justify-between items-center mb-2"
    >
      <div class="section-shikar-tours__title flex flex-col">
        <div class="flex flex-2 items-center">
          <h2 class="text-lg lg:text-xl">تور های شکار</h2>
          <NuxtImg
            src="images/icons/shekar.webp"
            class="object-contain w-[20px] h-[20px]"
          />
        </div>
        <p class="text-sm sm:text-md mt-1">
          قیمت منصفانه نسبت به کیفیت و امکانات
        </p>
      </div>

      <UButton
        to="/tours"
        label="مشاهده همه"
        color="neutral"
        variant="outline"
        class="text-md"
      />
    </div>

    <div class="section-shikar-tours__body">
      <SwiperBaseSlider
        :items="listtours"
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
let listtours = [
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
