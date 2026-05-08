<template>
  <section class="section-services flex flex-col gap-1 mb-4">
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
            class="ticket-card flex items-center justify-between p-6 bg-gray-100 w-[300px] h-[80px] max-w-lg mx-auto"
          >
            <div class="flex-shrink-0">
              <component
                :is="item.icon"
                size="lg"
                iconColor="text-primary"
              />
            </div>

            <div
              class="border-r-2 border-dashed border-gray-300 h-12 mx-4"
            ></div>

            <div class="flex flex-col gap-1">
              <h3 class="text-md font-bold text-gray-900">{{ item.title }}</h3>
              <p class="text-gray-600 text-sm">{{ item.description }}</p>
            </div>
          </div>
        </template>
      </SwiperBaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
let listServices = [
  {
    title: "پاسخگویی در لحظه",
    description: "خیلی سریع رزروت رو انجام بده",
    icon: "IconsHotel",
  },
   {
    title: "پاسخگویی در لحظه",
    description: "خیلی سریع رزروت رو انجام بده",
    icon: "IconsHotel",
  },
   {
    title: "پاسخگویی در لحظه",
    description: "خیلی سریع رزروت رو انجام بده",
    icon: "IconsHotel",
  },
];
</script>
<style>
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

  border-radius: 16px;
}
</style>
