<template>
  <section class="section-services flex flex-col gap-1 mb-10">
    <div class="section-services__body">
      <SwiperBaseSlider
        :items="listServices"
        :classSwiperSlide="['!w-auto']"
        :breakpoints="{
          0: { slidesPerView: 'auto', spaceBetween: 20 },
        }"
      >
        <template #default="{ item }">
          <div
            class="before:content before:border-[1px] before:w-[25px] before:h-[28px] before:top-[26.1px] before:border-gray-400 before:absolute before:left-[-0.7rem] before:rounded-full before:z-2 after:content after:border-[1px] after:border-gray-400 after:w-[25px] after:h-[28px] after:top-[26.1px] after:absolute after:right-[-0.7rem] after:rounded-full after:z-2"
          >
            <div
              class="ticket-card rounded-lg flex items-center border border-gray-400 justify-between p-6 bg-gray-100 w-[260px] lg:w-[280px] h-[80px] max-w-lg mx-auto"
            >
              <div class="flex-shrink-0">
                <component :is="item.icon" size="lg" iconColor="text-primary" />
              </div>

              <div
                class="border-r-2 border-dashed border-gray-300 h-12 mx-4"
              ></div>

              <div class="flex flex-col gap-1">
                <h3 class="text-[1rem] text-nowrap">
                  {{ item.title }}
                </h3>
                <p class="text-gray-600 text-sm">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </template>
      </SwiperBaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
import IconsHotel from "../icons/hotel.vue";

let listServices = [
  {
    title: "پاسخگویی در لحظه",
    description: "خیلی سریع رزروت رو انجام بده.",
    icon: IconsHotel,
  },
  {
    title: "تضمین کف قیمت",
    description: "پایین تر قیمت رو بدون  واسطه بگیر.",
    icon: IconsHotel,
  },
  {
    title: "تصاویر اختصاصی",
    description: "تصاویر اتاق رو ببین و از کیفیتش مطمئن  شو.",
    icon: IconsHotel,
  },
  {
    title: "مشاهده رایگان قبل از سفر",
    description: "قبل از سفر راهنمایی تخصصی بگیر و با خیال راحت سفر کن.",
    icon: IconsHotel,
  },
];
</script>
<style>
.section-services__body .swiper-slide {
  overflow: hidden;
}

.ticket-card {
  --r: 14px;

  -webkit-mask:
    radial-gradient(var(--r) at 0 50%, #0000 98%, #000) left / 51% 100%
      no-repeat,
    radial-gradient(var(--r) at 100% 50%, #0000 98%, #000) right / 51% 100%
      no-repeat;

  mask:
    radial-gradient(var(--r) at 0 50%, #0000 98%, #000) left / 51% 100%
      no-repeat,
    radial-gradient(var(--r) at 100% 50%, #0000 98%, #000) right / 51% 100%
      no-repeat;
}
</style>
