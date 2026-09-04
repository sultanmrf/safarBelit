<template>
  <section class="section-shikar-hotels flex flex-col gap-1 mb-8">
    <div
      class="section-shikar-hotels__header flex justify-between items-center mb-2"
    >
      <div class="section-shikar-hotels__title flex flex-col">
        <div class="flex flex-2 items-center">
          <h2 class="text-lg">هتل های شکار</h2>
          <NuxtImg
            src="images/icons/shekar.webp"
            class="object-contain w-[20px] h-[20px]"
          />
        </div>
        <p class="text-sm sm:text-md mt-1 mt-1 font-semibold">
          قیمت منصفانه نسبت به کیفیت و امکانات
        </p>
      </div>

      <UButton
        to="/hotels"
        label="مشاهده همه"
        color="neutral"
        variant="outline"
        class="text-md"
      />
    </div>

    <div class="section-shikar-hotels__body">
      <SwiperBaseSlider
        :items="hotels"
        :classSwiperSlide="['!w-auto']"
        :breakpoints="{
          0: { slidesPerView: 'auto', spaceBetween: 12 },
        }"
      >
        <template #default="{ item }">
          <CardsHotelCard
            :title="item.title"
            :src="item.thumbnail"
            :link="'/hotels/' + item.city + '/' + item.slug"
            :address="item.location?.address"
            :price="item.price"
            :rate="item.rating"
            :reviews="item.reviewCount"
            :stars="item.stars"
            class="my-3"
          />
        </template>
      </SwiperBaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">

const { hotels, fetchInitialHotels } = useHotels();

onMounted(async () => {
  await fetchInitialHotels();
});

</script>
