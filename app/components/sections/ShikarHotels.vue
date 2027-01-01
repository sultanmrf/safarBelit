<template>
  <section class="section-shikar-hotels flex flex-col gap-1 mb-8">
    <div class="section-shikar-hotels__header flex justify-between items-center mb-2">
      <div class="section-shikar-hotels__title flex flex-col">
        <div class="flex flex-2 items-center">
          <h2 class="text-lg">هتل های شکار</h2>
          <NuxtImg src="images/icons/shekar.webp" class="object-contain w-[20px] h-[20px]" />
        </div>
        <p class="text-sm sm:text-md mt-1 mt-1 font-semibold">
          قیمت منصفانه نسبت به کیفیت و امکانات
        </p>
      </div>
      <UButton to="/hotels" label="مشاهده همه" color="neutral" variant="outline" class="text-md" />
    </div>

    <div class="section-shikar-hotels__body">
    <div v-if="loading && !hotels.length" class="flex gap-3 overflow-hidden" role="status" aria-label="در حال بارگذاری هتل‌ها">
      <SkeletonHotelCardSkeleton v-for="index in 4" :key="index" class="w-[279px] shrink-0" />
    </div>
    <p v-else-if="failed" role="alert" class="text-sm text-muted">دریافت هتل‌ها ناموفق بود.</p>
    <p v-else-if="!hotels.length" class="text-sm text-muted">هتلی برای نمایش وجود ندارد.</p>
    <SwiperBaseSlider :timer="false" v-else :items="hotels" :classSwiperSlide="['!w-auto']" :spaceBetween="12">
      <template #default="{ item }">
        <HotelCard :title="item.name" :src="item.featured_image?.url ?? ''"
          :link="`/hotels/${encodeURIComponent(item.city.slug)}/${encodeURIComponent(item.slug)}`"
          :address="item.address ?? ''"
          :price="item.display_price === null ? '—' : new Intl.NumberFormat('fa-IR').format(item.display_price)"
          :rate="item.average_rating ?? 0" :reviews="item.reviews_count" :stars="item.star_rating ?? 0" />
      </template>
    </SwiperBaseSlider>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { HotelListItem } from "~~/types/hotel/public";
import HotelCard from "../cards/HotelCard.vue";

defineProps<{ hotels: HotelListItem[]; loading: boolean; failed: boolean }>();
</script>
