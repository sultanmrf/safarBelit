<template>
  <section class="section-shikar-villa flex flex-col gap-1 mb-10">
    <div class="section-shikar-villa__header flex justify-between items-center">
      <div class="section-shikar-villa__title flex flex-col">
        <div class="flex flex-2 items-center">
          <h2>ویلا های اطراف مشهد</h2>
          <NuxtImg
            src="images/icons/shekar.webp"
            class="object-contain w-[20px] h-[20px]"
          />
        </div>
        <p class="text-sm sm:text-md mt-1">
          یه ویلا استخردار بگیر و آخر هفته رو خوش بگذرون
        </p>
      </div>

      <UButton
        to="/villa"
        label="مشاهده همه"
        color="neutral"
        variant="outline"
      />
    </div>

    <div class="section-shikar-villa__body">
      <SwiperBaseSlider
        :items="listvilla"
        :classSwiperSlide="['!w-auto']"
        :breakpoints="{
          0: { slidesPerView: 'auto', spaceBetween: 12 },
        }"
      >
        <template #default="{ item }">
          <CardsVillaCard
            :title="item.title"
            :src="item.src"
            :link="item.link"
            :address="item.address"
            :price="item.price"
            :roomCount="item.roomCount"
            :descriptionAdd="item.descriptionAdd"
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
